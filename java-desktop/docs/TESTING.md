# Test and screenshot checklist

Automated checks in `Verification.java` use a temporary H2 file, reset after each run. The test harness covers empty/idempotent schema, required fields, quantity, pickup time, polymorphic labels, persistence after reopen, status filtering, quote-safe binding, matching, rejected workflow jumps, deletion policy, successful delivery, export escaping/privacy, and allowed deletion. Run `mvn test` from `java-desktop/` and save the actual output as submission evidence.

**Recorded development check:** All 23 checks passed using OpenJDK 21 (`javac --release 17`) with H2 2.3.232 on Linux. See [`AUTOMATED-RESULTS.txt`](AUTOMATED-RESULTS.txt) for the captured output. This was a direct compile and run of `Verification.java`, not a live Swing session. Repeat the check with Maven and complete the manual tests on your presentation computer.

| Manual Swing check | Expected result | Fill in observed result |
|---|---|---|
| Open launcher and navigate between dashboard and offers | Pages are reachable and keyboard focus is visible | |
| Save an offer with zero or non-numeric portions | Warning; form stays open and values are retained | |
| Add an NGO and schedule a saved offer | Status and NGO appear in the correct row | |
| Filter, sort, then edit a highlighted offer | Selected record is the one shown in the edit dialog | |
| Correct a test error, then complete a handoff | Record becomes DELIVERED and cannot be edited/deleted | |
| Confirm delete on a duplicate NEW offer | Only the selected unreviewed offer disappears | |
| Export and reopen application | CSV has no donor/address; data still loads after restart | |

Capture actual screenshots on a desktop running the app, using fictitious data. Suggested names: `01-dashboard.png`, `02-new-offer.png`, `03-validation.png`, `04-donations-and-status.png`, `05-csv-export.png`. Store them together under `docs/screenshots/` before submitting. Add your date, OS/JDK version, observed results, and any fixes to your final report. Do not substitute the Figma website screenshots for Swing evidence.
