# Presentation and live demo

## Open before presenting

1. [`SLIDES.html`](SLIDES.html) in a desktop browser. Use the slide numbers or Left/Right arrows. Print to PDF for a backup.
2. Run `mvn compile exec:java` from `java-desktop/`, and leave Swing open on **Dashboard**. Use only fictional records.
3. In your IDE, open `Domain.java`, `JdbcStore.java`, `schema.sql`, and `Verification.java`. Use [`README.md`](../README.md) for their exact paths.
4. Open [`REPORT.md`](REPORT.md), your real screenshots, and your actual terminal test results. Complete the team slots in the slides and [`TEAMWORK.md`](TEAMWORK.md) before the demo.

Follow slides 1–4 before switching to the desktop app on slide 5. Use slides 6–7 for code and test output. On slide 8, give each member time to explain their real contribution. Close with slide 9 and questions.

## Live demonstration (about five minutes)

1. Start the desktop app. Show the dashboard and open **NGO partners**. Add a fictional NGO such as `Neighbourhood Kitchen`; cancel the dialog when done.
2. Open **New food offer**. Enter fictional donor `Campus Canteen`, food `Packed lunches`, an address like `Campus demo building`, and keep the prefilled future pickup time. Try `0` portions first; show the warning, change it to `24`, and save.
3. Open the offers table, filter to **NEW**, select your row and choose **Edit selected**. Assign the NGO, choose **SCHEDULED**, save, then move the same offer through **COLLECTED** and **DELIVERED**.
4. Create a clearly named duplicate demo offer and delete that **NEW** row using the confirmation prompt. Do not delete the delivered row.
5. Return to Dashboard and export the donation summary. Open the CSV to verify status and quantities. Restart the app and show that the delivered record is still present.
6. Open the source in your IDE and trace the flow from the Swing event handler to `RescueService.save()` and `JdbcStore.update()`. If showing the site too, explain that the two apps have separate databases.

## Viva prompts

- **Why an interface?** `RescueService` depends on `DonationStore`, not H2. The JDBC implementation can change without rewriting the workflow.
- **Where is polymorphism?** `Participant.displayName()` calls `role()`; the subclass decides which label is returned.
- **What are overloading and overriding here?** `required` accepts different parameter lists; `role` has the same signature but is implemented differently by each subtype.
- **Why a prepared statement?** SQL structure stays fixed while values are separately bound and typed. A name such as `O'Neil` is data, not part of the query.
- **What prevents invalid handoffs?** The enum and service limit transitions, and the database requires an existing NGO for scheduled/collected/delivered records.
- **How is local persistence different from the website?** The Swing program writes an H2 file on this machine. The website uses its own hosted Payload records.
