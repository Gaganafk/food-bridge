# Food Bridge — Java coursework edition

This is the **standalone Java Swing + JDBC project** for the course rubric. It runs on a computer with a desktop environment and stores records in a local H2 database. It does not share accounts, messages, reports, maps, or data with the Figma Make website. The desktop edition focuses on the donation-to-NGO handoff; the website remains the separate online companion.

## Run on your computer

Install a **JDK 17 or newer** and **Maven 3.9 or newer**. Open this folder in IntelliJ IDEA, Eclipse, or VS Code, or run from the repository root:

```sh
cd java-desktop
mvn test
mvn compile exec:java
```

Maven downloads H2 on first use. The app starts on the dashboard. The database is created automatically at `~/.foodbridge/desktop.mv.db` (inside your user profile on Windows). No Figma connection or separate database server is needed. Use fictional records for the presentation. The local database is not encrypted or shared; do not store sensitive contact data in the demo. Do not include the database file in your submission.

## Where to find the files

| What you need | Location from this folder |
|---|---|
| Build and dependency configuration | [`pom.xml`](pom.xml) |
| Dashboard, tables, forms and events | [`DesktopApp.java`](src/main/java/org/foodbridge/ui/DesktopApp.java) |
| Java classes, inheritance, interfaces, and enums | [`Domain.java`](src/main/java/org/foodbridge/model/Domain.java), [`DonationStore.java`](src/main/java/org/foodbridge/data/DonationStore.java) |
| Database tables, relationships and indexes | [`schema.sql`](src/main/resources/schema.sql) |
| JDBC connection and prepared SQL | [`JdbcStore.java`](src/main/java/org/foodbridge/data/JdbcStore.java) |
| Workflow, validation and CSV export | [`RescueService.java`](src/main/java/org/foodbridge/service/RescueService.java) |
| Automated integration and validation checks | [`Verification.java`](src/test/java/org/foodbridge/Verification.java) |
| Weeks 1–11 rubric checklist and requirements | [`docs/RUBRIC.md`](docs/RUBRIC.md) |
| Architecture, diagrams and algorithms | [`docs/DESIGN.md`](docs/DESIGN.md) |
| Written engineering report | [`docs/REPORT.md`](docs/REPORT.md) |
| Offline presentation slides | [`docs/SLIDES.html`](docs/SLIDES.html) |
| Demo, presentation and viva | [`docs/PRESENTATION.md`](docs/PRESENTATION.md) |
| Automated/manual test evidence checklist | [`docs/TESTING.md`](docs/TESTING.md) |
| Team roles, reviews, and contribution evidence | [`docs/TEAMWORK.md`](docs/TEAMWORK.md) |

The web dashboard is still at `src/app/(frontend)/page.tsx` in the repository root. Use Figma Make Preview or your published web URL to access the web app, not to run Swing.

## What to submit

Extract the coursework download and open **`java-desktop/`**. Start with the 40-point map in [`docs/RUBRIC.md`](docs/RUBRIC.md). Open `docs/SLIDES.html` in a browser and use the slide links or Left/Right arrows; use **Print → Save as PDF** if a presentation file is needed. Edit the clearly marked placeholders before presenting. Add your real team evidence, screenshots, and manual test observations to a local copy. Submit the folder with sources, `pom.xml`, and completed documentation unless the instructor specifies another format. Exclude build output (`target/`), local database files, and real donation records. The website link is supplemental, not a substitute for the Java app.
