# Architecture and diagrams

## Architecture

```mermaid
flowchart LR
    C[Local coordinator] --> UI[Swing dashboard, form and table]
    UI --> S[RescueService]
    S --> M[Donation and Participant model]
    S --> R[DonationStore interface]
    R --> J[JdbcStore implementation]
    J --> D[(Local H2 database)]
    S --> F[CSV summary file]
```

`ui` handles navigation, selection and messages; `service` validates and enforces handoff logic; `model` defines typed domain objects; `data` executes SQL. The app applies the bundled schema at startup. The database is not the Figma-hosted database.

## Use-case view

```mermaid
flowchart LR
    Donor[Donor supplies offer details] --> Coordinator[Local coordinator]
    NGO[NGO confirms handoff details] --> Coordinator
    subgraph Desktop[Food Bridge desktop]
        U1([Create and browse food offers])
        U2([Register NGO partner])
        U3([Assign partner and update handoff status])
        U4([Delete an unreviewed offer])
        U5([Export summary])
    end
    Coordinator --> U1 & U2 & U3 & U4 & U5
```

## Activity: submit and fulfill

```mermaid
flowchart TD
    A[Enter donor, food, portions, address and pickup time] --> B{Input valid?}
    B -- No --> C[Explain error and keep form values]
    C --> A
    B -- Yes --> D[Insert NEW offer]
    D --> E{Can an NGO receive it?}
    E -- Not yet --> D1[Leave NEW while coordinator checks]
    D1 --> E
    E -- Cannot proceed --> X[Mark CANCELLED]
    E -- Yes --> F[Select NGO and save SCHEDULED]
    F --> G[Confirm collection and save COLLECTED]
    G --> H[Confirm handoff and save DELIVERED]
```

When scheduled but not yet collected, cancellation is also possible. Delivered and cancelled offers remain in the table and cannot be edited. Only NEW offers can be deleted.

## Database structure

```mermaid
erDiagram
    PARTNER o|--o{ DONATION : receives
    PARTNER {
        bigint id PK
        string name UK
    }
    DONATION {
        bigint id PK
        string donor
        string food
        int portions
        string pickup
        datetime ready_at
        string status
        bigint partner_id FK
    }
```

The relationship is optional for unassigned offers; a scheduled, collected, or delivered offer must reference an NGO. Donor names are recorded directly on offers; there is no desktop user-account table. `schema.sql` is authoritative for data types, constraints and the status/pickup index.

## Algorithms to explain

1. **Validate and save:** Trim and check fields; validate portions and new pickup time; create NEW or read the current status and check for an allowed transition. Update only if the status still matches the previous status. Give feedback after the database write.
2. **Read and filter:** Bind the selected status to a prepared query, left-join NGO names, and sort by ready time and ID. Map the result set into a `List<Donation>`. Table sorting preserves the correct record by converting selected view row to model row.
3. **Delete:** Require UI confirmation; the repository condition restricts deletion to an existing NEW offer.
4. **Export:** Read all offers for the dashboard export, then stream columns to a CSV file. Quote values and exclude donor names and pickup addresses.
