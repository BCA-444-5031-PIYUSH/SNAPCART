# `src/app/api/user/order`

This folder contains the endpoint for placing a cash-on-delivery order.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- accept cart items, user, payment mode, total, and address
- create a new order document
- emit a realtime `new-order` event for admin listeners

