# onlineBookStore
This repository contains the online book store application.

## Fixing an existing MySQL order status column

The backend stores order statuses as text, including `PENDING_PAYMENT`. If an existing database reports `Data truncated for column 'order_status'`, update the column once:

```sql
ALTER TABLE orders MODIFY COLUMN order_status VARCHAR(32) NULL;
```

Back up the database before applying schema changes, then restart the backend.
