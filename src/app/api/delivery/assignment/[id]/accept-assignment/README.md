# `src/app/api/delivery/assignment/[id]/accept-assignment`

This folder contains the endpoint that lets a delivery worker accept a broadcast assignment.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- ensure a delivery worker is authenticated
- ensure the assignment still exists and is still broadcasted
- ensure the worker does not already hold another active assignment
- mark the assignment as accepted
- attach the delivery worker to the order
- emit an `order-assigned` realtime event
- remove that worker from other pending broadcasts

