# `src/app/admin`

This folder contains the admin-facing pages of Snapcart.

## Purpose

The admin area is the operational control surface for:

- grocery catalog management
- order monitoring
- manual order-status changes
- dispatch initiation into the delivery workflow

## Subfolders

- [add-grocery/README.md](add-grocery/README.md)
- [manage-orders/README.md](manage-orders/README.md)
- [view-grocery/README.md](view-grocery/README.md)

## Access Model

These pages are intended for users whose role is `admin`. Route protection is enforced at the application level through `src/proxy.ts`.

