# `src/app/api/user/stripe/webhook`

This folder contains the Stripe webhook endpoint.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- verify webhook signature
- inspect Stripe events
- mark the related order as paid when checkout completes

