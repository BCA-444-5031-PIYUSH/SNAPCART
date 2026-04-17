# `src/app/admin/manage-orders`

This folder contains the admin page for order operations.

## File

- `page.tsx`: renders the order-management screen and lightweight reporting UI

## Responsibilities

- fetch all orders from `/api/admin/get-orders`
- render them through `AdminOrderCard`
- listen for realtime order and assignment events
- generate a text summary report
- export that report to PDF using `jspdf`

## Why This Page Matters

This is where the commercial order lifecycle meets the operational dispatch lifecycle. From here, an admin can observe the system and push orders into delivery flow.

