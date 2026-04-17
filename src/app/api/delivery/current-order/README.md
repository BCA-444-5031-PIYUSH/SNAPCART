# `src/app/api/delivery/current-order`

This folder contains the endpoint that fetches the active assignment for the currently logged-in delivery worker.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- identify the current delivery worker through session
- search for an assignment in `assigned` state
- populate the related order
- return either `active: false` or the active assignment payload

