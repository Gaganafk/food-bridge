# Food Bridge — engineering project report

**Course / section:** [complete]  
**Team:** [fill in 3–4 actual members]  
**Submission date:** [complete]

## 1. Problem analysis

When donors have surplus food, coordinators need to know what is available, how much there is, when it can be picked up, and which NGO will receive it. If these details are scattered, a time-sensitive offer can be missed or marked complete without a confirmed handoff.

Food Bridge gives a local coordinator one place to enter offers and track their progression to delivery. Donors provide the food and pickup details; NGO partners receive the food; coordinators keep the operational record; community members benefit from redistribution.

| ID | Requirement | Evidence |
|---|---|---|
| F1 | Record food, portions, donor, pickup address, and a valid ready time | New food offer form and input checks |
| F2 | Browse and filter offers by handoff state | Swing table and parameterized status query |
| F3 | Add NGO partners; require an NGO before scheduling | Partner dialog, service validation, and relational constraints |
| F4 | Record collection, delivery or cancellation; delete only an unreviewed offer | Status rules and guarded SQL deletion |
| F5 | Export a summary without donor names or pickup addresses | CSV export and automated privacy check |
| NF1 | Retain offers after restart | File-backed H2 database and reopen test |
| NF2 | Reject invalid data and give actionable feedback | Form messages, checked exception, and SQL constraints |
| NF3 | Run locally without a separate database server | Swing desktop app with embedded H2 |

**Constraints:** JDK 17+, a desktop environment, local filesystem permissions, and one local operator. No desktop accounts or web synchronization. Use fictional records. This is a coordination tool, not a system that certifies food safety.

## 2. Solution design

See [`DESIGN.md`](DESIGN.md) for the architecture, use-case, activity, relational diagrams and algorithms. A Swing GUI connects to `RescueService`, which validates domain rules and calls the `DonationStore` interface. `JdbcStore` is the concrete H2 implementation. The service can be tested without launching the GUI, and SQL stays out of the Swing layer. H2 was selected because a file-backed embedded database demonstrates JDBC and persistence without a separate service.

## 3. Java and GUI implementation

`Domain.java` models donations and participants. `Participant` encapsulates the name in a private `final` field. Its `displayName()` method calls the overridden `role()` on `Donor` and `Partner`. `Donation` offers two constructor signatures, and `required(...)` provides method overloading. `MAX_PORTIONS` is `static final`. `DonationStore` decouples service logic and storage.

`DesktopApp.java` uses a `CardLayout` for dashboard navigation, Swing form controls for entry, a `JTable` for reviewing records, and listeners for saving, filtering, and deleting. Invalid integer and date values are handled alongside domain failures reported by the checked `ValidationException`. `RescueService` uses parameterized collections, optionals, a status enum, and file I/O for the CSV summary. Try-with-resources closes JDBC and file resources.

## 4. Database implementation

[`schema.sql`](../src/main/resources/schema.sql) creates `partners` and `donations`. The donations table has a foreign key to `partners` and constraints on quantity and status. Multiple offers may reference the same NGO, but a single offer has at most one assigned NGO. A composite index supports the status and pickup-time ordering. `JdbcStore` uses prepared INSERT, SELECT, UPDATE and DELETE statements; the list query left-joins partner names so unassigned offers are still displayed. Writes check affected rows where appropriate.

## 5. Testing, debugging and results

[`TESTING.md`](TESTING.md) records the automated run and provides a manual test matrix. The automated checks exercise both pure domain logic and a temporary file-backed JDBC database. Negative cases include skipped workflow states, missing or invalid NGO relations, bad inputs, and attempted deletion of a scheduled offer. A rejected write must leave the original offer unchanged. Testing the real Swing session is separate from testing Java and JDBC in a headless environment.

**Add your own observed test results and evidence:** Record OS/JDK, test date, expected vs actual, and any fixes you made. Insert labeled screenshots for the dashboard, entry form, validation error, status table, and CSV export. Do not present the screenshot checklist as completed evidence.

## 6. Conclusion and limitations

The project demonstrates a complete local food-offer workflow: capture, validate, assign, schedule, collect and deliver. File-backed storage preserves records between application launches. Its scope does not include desktop authentication, multi-user staffing, maps, private messages, or sync with the existing website. Those website capabilities are separate and are not evidence for the Java rubric. For a future production rollout, evaluate secure multi-user access, food-safety procedures, and audit history.

**Appendices:** [`RUBRIC.md`](RUBRIC.md) (requirements traceability) · [`TEAMWORK.md`](TEAMWORK.md) (real contributions) · [`PRESENTATION.md`](PRESENTATION.md) (live demo and viva).
