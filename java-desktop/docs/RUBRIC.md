# Food Bridge — 40-point rubric and Weeks 1–11

Use this as a navigation sheet on demo day. The points are the **rubric weights**, not a predicted grade. Paths below are relative to `java-desktop/`; Java filenames are linked from [`README.md`](../README.md).

| Criterion | Max | Where to open it | What to present for the exemplary descriptor |
|---|---:|---|---|
| Problem Analysis & Solution Design | 6 | [`REPORT.md`](REPORT.md) §1–2, [`DESIGN.md`](DESIGN.md), slides 2–3 | Name the engineering problem, stakeholders, functional and non-functional requirements, and single-machine/privacy constraints. Trace one offer through the activity diagram and explain why Swing, JDBC, and embedded H2 fit the scope. |
| Java OOP & Core Concepts | 8 | `Domain.java`, `DonationStore.java`, `RescueService.java`; slide 4 | Point to a class, object, constructor, private field, getter, `static` method, and `final` field. Compare the two `required` overloads with overriding `role()`. Walk through polymorphic `displayName()` and explain the abstract base type and repository interface. |
| JavaFX / Swing GUI Implementation | 6 | Run Swing; `DesktopApp.java`; slide 5 | Navigate Dashboard → NGO partners → New offer → Browse & manage offers. Enter `0` portions, show feedback and retained inputs, correct it, save, then filter the table. Point out the labels, inputs, buttons and listeners. |
| JDBC & Database Implementation | 6 | `schema.sql`, `JdbcStore.java`; slide 6 | Show the NGO foreign key. Demonstrate create/read/update/delete on fictional offers and restart to prove persistence. Show a `PreparedStatement` with bound values and the filtered `LEFT JOIN` query. Demo only deleting a NEW duplicate. |
| Advanced Java Features & Exception Handling | 4 | `Domain.java`, `RescueService.java`, `Verification.java`; slide 7 | Explain `List<Donation>`, `Optional<Donation>`, enum rules, CSV file I/O, and try-with-resources. Show one failed built-in number parse and one rejected custom `ValidationException`, then show the export. |
| Teamwork & Collaboration | 3 | [`TEAMWORK.md`](TEAMWORK.md); slide 8 | Each of the 3–4 real members explains a contribution, a collaboration handoff, and dated evidence. Show your own meeting/review history rather than a generic role list. |
| Presentation & Demonstration | 3 | [`SLIDES.html`](SLIDES.html), [`PRESENTATION.md`](PRESENTATION.md) | Present problem → design → Swing demo → OOP/JDBC → actual results. Demonstrate the handoff live, then answer viva questions. Keep screenshots available as backup. |
| Report & Documentation | 4 | [`REPORT.md`](REPORT.md), [`TESTING.md`](TESTING.md), [`DESIGN.md`](DESIGN.md) | Submit the report with design, implementation, schema, test results, limitations, conclusions, and real labeled screenshots. Walk the evaluator through your results and evidence. |
| **Total** | **40** | | |

## Weeks 1–11

| Week | Evidence and deliverables |
|---|---|
| 1 — Team and brainstorming | Fill the 3–4 real team slots and record decisions in [`TEAMWORK.md`](TEAMWORK.md). Suggested concepts to compare: food rescue, pantry inventory, and volunteer scheduling. |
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

## Week 2: problem, stakeholders and requirements

**Problem:** Donors need a way to record time-sensitive surplus food, and coordinators need to know which NGO will receive it. Without a shared handoff record, details can be missed and good food wasted.

**Objective:** Demonstrate a traceable rescue workflow from a recorded offer to a delivered handoff, with clear validation and local persistence.

**Stakeholders:** Food donors provide the details; NGOs receive and distribute food; a local coordinator operates the Swing app; community members are the beneficiaries. The instructor evaluates the implementation and demonstration.

**Functional requirements:** Enter and review offers; view and filter by status; add/list NGO partners; assign an NGO before scheduling; record collection and delivery; cancel ineligible offers before collection; delete unreviewed duplicates with confirmation; export a privacy-limited summary.

**Non-functional requirements:** Reject invalid or blank fields; keep records after restart; use prepared queries and enforce the foreign key; show friendly feedback and avoid leaking pickup addresses into exports. Persist the offered pickup time as local wall-clock time.

**Constraints:** Single-machine desktop app, Java 17+, local file permissions, H2 embedded database, no web sync or desktop authentication. Use fictitious data for coursework. Real food-safety policy and verification depend on the operating organization.
