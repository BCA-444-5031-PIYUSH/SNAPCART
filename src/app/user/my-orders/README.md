# `src/app/user/my-orders`

This folder contains the order-history page for the shopper.

## File

- `page.tsx`: lists the authenticated user's previous and active orders

## Responsibilities

- fetch orders from `/api/user/my-orders`
- render each one through `UserOrderCard`
- listen for realtime assignment events so the user can see when a delivery partner is attached

