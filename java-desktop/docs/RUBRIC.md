# Food Bridge — Weeks 1–11 rubric map

| Week | Evidence and deliverables |
|---|---|
| 1 — Team and brainstorming | Fill the 3–4 real team slots below. Record your actual brainstorming notes; suggested concepts to compare are food rescue, pantry inventory, and volunteer scheduling. |
| 2 — Project selection | Use the problem, objectives, users, requirements and constraints below. Adapt them to your team's project justification. |
| 3 — Requirements and solution | [`DESIGN.md`](DESIGN.md): architecture, modules, use-case diagram, activity diagram, and relational model. |
| 4 — Java OOP I | `Domain.java`: objects, constructors, private fields, access modifiers, `static` methods, `final` fields/classes, overloaded `Donation` constructors and overloaded `required` methods. |
| 5 — Java OOP II | `Participant` is abstract; `Donor` and `Partner` inherit it and override `role()`. `displayName()` dispatches to each subtype. `DonationStore` is an interface implemented by `JdbcStore`; packages separate responsibilities. |
| 6 — Swing GUI | `DesktopApp.java`: dashboard, form dialogs, buttons, labels, inputs, table, status filter, event listeners, validation and visible feedback. |
| 7 — Database/JDBC | `schema.sql` and `JdbcStore.java`: database creation, tables, foreign key, joins, prepared statements, create/read/update/delete. |
| 8 — Advanced Java | Typed lists and optionals; status enum; CSV file I/O; checked `ValidationException`; `SQLException`, date/number parsing, try-with-resources. Swing uses its event dispatch thread; background workers beyond that are optional and not implemented. |
| 9 — Integration and testing | `Verification.java` tests H2 + repository + service; run and record manual Swing scenarios from [`TESTING.md`](TESTING.md). |
| 10 — Documentation and review | Review [`DESIGN.md`](DESIGN.md) and [`TESTING.md`](TESTING.md), record real contributions, capture screenshots, and log remaining fixes. |
| 11 — Presentation and viva | [`PRESENTATION.md`](PRESENTATION.md): slide outline, live demonstration script, Java/JDBC examples, and practice questions. |

## Week 1: team record

| Member name and ID | Actual work completed | Evidence (file, note, or commit) |
|---|---|---|
| [Member 1] | | |
| [Member 2] | | |
| [Member 3] | | |
| [Member 4, if applicable] | | |

Add your meeting date, candidate ideas, why the team chose Food Bridge, and each person's actual contribution. Do not submit the placeholders as completed work.

## Week 2: problem, stakeholders and requirements

**Problem:** Donors need a way to record time-sensitive surplus food, and coordinators need to know which NGO will receive it. Without a shared handoff record, details can be missed and good food wasted.

**Objective:** Demonstrate a traceable rescue workflow from a recorded offer to a delivered handoff, with clear validation and local persistence.

**Stakeholders:** Food donors provide the details; NGOs receive and distribute food; a local coordinator operates the Swing app; community members are the beneficiaries. The instructor evaluates the implementation and demonstration.

**Functional requirements:** Enter and review offers; view and filter by status; add/list NGO partners; assign an NGO before scheduling; record collection and delivery; cancel ineligible offers before collection; delete unreviewed duplicates with confirmation; export a privacy-limited summary.

**Non-functional requirements:** Reject invalid or blank fields; keep records after restart; use prepared queries and enforce the foreign key; show friendly feedback and avoid leaking pickup addresses into exports. Persist the offered pickup time as local wall-clock time.

**Constraints:** Single-machine desktop app, Java 17+, local file permissions, H2 embedded database, no web sync or desktop authentication. Use fictitious data for coursework. Real food-safety policy and verification depend on the operating organization.
