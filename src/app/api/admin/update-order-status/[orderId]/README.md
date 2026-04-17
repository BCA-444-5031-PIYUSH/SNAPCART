# `src/app/api/admin/update-order-status/[orderId]`

This folder contains the endpoint for updating the status of a single order.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- load the target order
- apply the requested status
- if status becomes `out of delivery` and no assignment exists:
  - search nearby delivery workers using geospatial lookup
  - filter out busy delivery workers
  - create a `DeliveryAssignment`
  - emit realtime assignment events
- emit order-status updates

## Domain Importance

This route is the handoff point from order management into dispatch logic.

