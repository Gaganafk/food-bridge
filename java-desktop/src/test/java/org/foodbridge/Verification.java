package org.foodbridge;

import java.nio.file.Files;
import java.sql.SQLException;
import java.time.*;
import java.util.Comparator;
import org.foodbridge.data.JdbcStore;
import org.foodbridge.model.Domain.*;
import org.foodbridge.service.RescueService;
import static org.foodbridge.model.Domain.required;

public final class Verification {
    private static int checks;

    public static void main(String[] args) throws Exception {
        verifyDomain();
        var temp = Files.createTempDirectory("foodbridge-verification");
        try {
            var clock = Clock.fixed(Instant.parse("2030-01-01T12:00:00Z"), ZoneOffset.UTC);
            var ready = LocalDateTime.now(clock).plusHours(1);
            var url = "jdbc:h2:file:" + temp.resolve("test");
            var store = new JdbcStore(url);
            store.initialize();
            store.initialize();
            var service = new RescueService(store, clock);
            check(service.list(null).isEmpty(), "empty database + idempotent schema");
            expectInvalid(() -> service.save(new Donation(new Donor(" "), "Rice", 3, "Hall", ready)), "blank donor");
            expectInvalid(() -> service.save(new Donation(new Donor("Donor"), "Rice", 0, "Hall", ready)), "zero portions");
            expectInvalid(() -> service.save(new Donation(new Donor("Donor"), "Rice", 3, "Hall", ready.minusDays(1))), "past pickup");
            service.addPartner("Neighbourhood Kitchen");
            expectSql(() -> service.addPartner("Neighbourhood Kitchen"), "23505", "database rejects duplicate NGO");
            var partner = service.partners().get(0);
            check(partner.displayName().endsWith("NGO partner"), "polymorphic participant label");
            var draft = new Donation(new Donor("O'Neil"), "Bread, rolls", 24, "Private pickup address", ready);
            long id = service.save(draft);
            var reopened = new RescueService(new JdbcStore(url), clock);
            check(reopened.list(Status.NEW).get(0).donor().name().equals("O'Neil"), "create, filter, prepared binding, restart persistence");
            expectInvalid(() -> service.save(update(id, draft, Status.DELIVERED, partner)), "reject workflow jump");
            expectInvalid(() -> service.save(update(id, draft, Status.SCHEDULED, null)), "require matched NGO");
            expectSql(() -> service.save(update(id, draft, Status.SCHEDULED,
                new Partner(Long.MAX_VALUE, "Missing NGO"))), "23506", "database rejects an unknown foreign key");
            check(store.find(id).orElseThrow().status() == Status.NEW, "failed write leaves the original offer unchanged");
            service.save(update(id, draft, Status.SCHEDULED, partner));
            check(service.list(Status.SCHEDULED).get(0).partner().id() == partner.id(), "update and join with NGO");
            expectInvalid(() -> service.delete(id), "protect scheduled offer");
            service.save(update(id, draft, Status.COLLECTED, partner));
            service.save(update(id, draft, Status.DELIVERED, partner));
            check(service.list(Status.DELIVERED).size() == 1, "complete collection and delivery");
            expectInvalid(() -> service.save(update(id, draft, Status.NEW, partner)), "closed offer cannot be edited");
            var csv = temp.resolve("summary.csv");
            service.export(csv, null);
            String content = Files.readString(csv);
            check(content.contains("\"Bread, rolls\"") && content.contains("DELIVERED"), "CSV export and escaping");
            check(!content.contains("Private pickup address") && !content.contains("O'Neil"), "export excludes private details");
            long cancelled = service.save(draft);
            service.save(update(cancelled, draft, Status.CANCELLED, null));
            check(service.list(Status.CANCELLED).size() == 1 && service.list(Status.DELIVERED).size() == 1,
                "cancel without NGO and keep delivered offers separate");
            long deletable = service.save(draft);
            service.delete(deletable);
            check(store.find(deletable).isEmpty(), "delete unreviewed offer");
            System.out.println("Passed " + checks + " Food Bridge checks.");
        } finally {
            try (var files = Files.walk(temp)) {
                for (var file : files.sorted(Comparator.reverseOrder()).toList()) Files.deleteIfExists(file);
            }
        }
    }

    private static void verifyDomain() throws Exception {
        check(required("  bread  ", "Food").equals("bread"), "unit: trim required input");
        expectInvalid(() -> required("bread", "Food", 4), "unit: honor custom length bound");
        check(Status.NEW.canMoveTo(Status.SCHEDULED) && !Status.NEW.canMoveTo(Status.COLLECTED),
            "unit: prevent skipped workflow steps");
        check(!Status.CANCELLED.canMoveTo(Status.NEW) && !Status.DELIVERED.canMoveTo(Status.NEW),
            "unit: final statuses cannot be reopened");
    }

    private static Donation update(long id, Donation draft, Status status, Partner partner) {
        return new Donation(id, draft.donor(), draft.food(), draft.portions(), draft.pickup(), draft.readyAt(), status, partner);
    }

    private static void check(boolean result, String name) {
        if (!result) throw new AssertionError(name);
        checks++;
        System.out.println("PASS: " + name);
    }

    private static void expectInvalid(Scenario scenario, String name) throws Exception {
        try {
            scenario.run();
        } catch (ValidationException expected) {
            check(true, name);
            return;
        }
        throw new AssertionError("Expected validation failure: " + name);
    }

    private static void expectSql(Scenario scenario, String state, String name) throws Exception {
        try {
            scenario.run();
        } catch (SQLException expected) {
            check(state.equals(expected.getSQLState()), name);
            return;
        }
        throw new AssertionError("Expected a database constraint failure: " + name);
    }

    private interface Scenario { void run() throws Exception; }
}
