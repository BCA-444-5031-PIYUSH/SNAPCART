# `src/app/api/delivery/get-assignments`

This folder contains the endpoint for listing assignments broadcast to the current delivery worker.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- identify the delivery worker from session
- find `brodcasted` assignments that include that worker in `brodcastedTo`
- populate the linked order

