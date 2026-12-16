package org.foodbridge.model;

import java.time.LocalDateTime;
import java.util.Objects;

public final class Domain {
    public static final int MAX_PORTIONS = 100_000;

    private Domain() {}

    public enum Status {
        NEW, SCHEDULED, COLLECTED, DELIVERED, CANCELLED;

        public boolean canMoveTo(Status next) {
            return this == next || switch (this) {
                case NEW -> next == SCHEDULED || next == CANCELLED;
                case SCHEDULED -> next == COLLECTED || next == CANCELLED;
                case COLLECTED -> next == DELIVERED;
                case DELIVERED, CANCELLED -> false;
            };
        }
    }

    public abstract static class Participant {
        private final String name;

        protected Participant(String name) {
            this.name = name;
        }

        public final String name() { return name; }
        public abstract String role();
        public final String displayName() { return name + " · " + role(); }
    }

    public static final class Donor extends Participant {
        public Donor(String name) { super(name); }
        @Override public String role() { return "Donor"; }
    }

    public static final class Partner extends Participant {
        private final long id;

        public Partner(long id, String name) {
            super(name);
            this.id = id;
        }

        public long id() { return id; }
        @Override public String role() { return "NGO partner"; }
        @Override public String toString() { return name(); }
    }

    public record Donation(
        long id, Donor donor, String food, int portions, String pickup,
        LocalDateTime readyAt, Status status, Partner partner
    ) {
        public Donation {
            Objects.requireNonNull(donor);
            Objects.requireNonNull(readyAt);
            Objects.requireNonNull(status);
        }

        public Donation(Donor donor, String food, int portions, String pickup, LocalDateTime readyAt) {
            this(0, donor, food, portions, pickup, readyAt, Status.NEW, null);
        }
    }

    public static final class ValidationException extends Exception {
        public ValidationException(String message) { super(message); }
    }

    public static String required(String value, String label) throws ValidationException {
        return required(value, label, 100);
    }

    public static String required(String value, String label, int max) throws ValidationException {
        String result = value == null ? "" : value.strip();
        if (result.isEmpty() || result.length() > max) {
            throw new ValidationException(label + " must contain 1–" + max + " characters.");
        }
        return result;
    }
}
