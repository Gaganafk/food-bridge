package org.foodbridge.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import org.foodbridge.data.DonationStore;
import org.foodbridge.model.Domain.*;
import static org.foodbridge.model.Domain.MAX_PORTIONS;
import static org.foodbridge.model.Domain.required;

public final class RescueService {
    private final DonationStore store;
    private final Clock clock;

    public RescueService(DonationStore store) { this(store, Clock.systemDefaultZone()); }
    public RescueService(DonationStore store, Clock clock) {
        this.store = store;
        this.clock = clock;
    }

    public List<Donation> list(Status status) throws SQLException { return store.list(status); }
    public List<Partner> partners() throws SQLException { return store.partners(); }
    public void addPartner(String name) throws ValidationException, SQLException {
        store.addPartner(required(name, "Partner name"));
    }

    public long save(Donation draft) throws ValidationException, SQLException {
        var donor = new Donor(required(draft.donor().name(), "Donor"));
        var food = required(draft.food(), "Food");
        var pickup = required(draft.pickup(), "Pickup address", 240);
        if (draft.portions() < 1 || draft.portions() > MAX_PORTIONS) {
            throw new ValidationException("Portions must be between 1 and 100,000.");
        }
        if (draft.id() == 0) {
            if (draft.readyAt().isBefore(LocalDateTime.now(clock).withSecond(0).withNano(0))) {
                throw new ValidationException("Pickup must be scheduled for now or later.");
            }
            return store.insert(new Donation(donor, food, draft.portions(), pickup, draft.readyAt()));
        }
        var current = store.find(draft.id()).orElseThrow(() -> new ValidationException("This offer no longer exists."));
        if (current.status() == Status.DELIVERED || current.status() == Status.CANCELLED) {
            throw new ValidationException("Closed offers cannot be edited.");
        }
        if (!current.status().canMoveTo(draft.status())) {
            throw new ValidationException("Status cannot change from " + current.status() + " to " + draft.status() + ".");
        }
        if (draft.status() != Status.NEW && draft.status() != Status.CANCELLED && draft.partner() == null) {
            throw new ValidationException("Choose an NGO partner for the handoff.");
        }
        var update = new Donation(draft.id(), donor, food, draft.portions(), pickup, draft.readyAt(), draft.status(), draft.partner());
        if (!store.update(update, current.status())) throw new ValidationException("The offer changed. Refresh and try again.");
        return draft.id();
    }

    public void delete(long id) throws ValidationException, SQLException {
        if (!store.deleteNew(id)) throw new ValidationException("Only offers awaiting review can be deleted.");
    }

    public void export(Path path, Status status) throws IOException, SQLException {
        try (var writer = Files.newBufferedWriter(path)) {
            // Summary only: no donor name or pickup address.
            writer.write("ID,Food,Portions,Status,NGO\n");
            for (var offer : list(status)) {
                writer.write(offer.id() + "," + csv(offer.food()) + "," + offer.portions() + "," +
                    offer.status().name() + "," + csv(offer.partner() == null ? "" : offer.partner().name()) + "\n");
            }
        }
    }

    private static String csv(String value) {
        var prefix = value.stripLeading().matches("^[=+@\\-].*") ? "'" : "";
        return "\"" + prefix + value.replace("\"", "\"\"") + "\"";
    }
}
