# `src/app/api/user/get-order/[orderId]`

This folder contains the endpoint for fetching one order by ID.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- load the order by its MongoDB ID
- populate the assigned delivery worker
- return the full order payload used by the tracking screen

