# `src/app/api/user/payment`

This folder contains the endpoint for starting an online-payment order.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- accept order payload data
- create the order document
- create a Stripe Checkout session
- return the checkout URL to the browser

