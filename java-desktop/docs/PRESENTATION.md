# Presentation and live demo

## Slide outline

1. **Title and real team members:** Food Bridge — coordinating surplus food rescues.
2. **Problem and objective:** Why useful food can go to waste without timely coordination.
3. **Stakeholders and design:** Show the activity and architecture diagrams from [`DESIGN.md`](DESIGN.md).
4. **GUI:** Dashboard, new donation form, NGO assignment, and the status table. Add your own screenshots.
5. **Database:** Show the ER diagram, `schema.sql`, and one `PreparedStatement` in `JdbcStore.java`.
6. **Java concepts:** Show the abstract `Participant`, overridden `role()`, the `DonationStore` interface, generics, the status enum, and the custom exception.
7. **Results and limitations:** Show actual test output and briefly distinguish the local Java app from the online website.
8. **Demo/Q&A:** Follow the script below and explain your individual contributions.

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
