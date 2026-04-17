# `src/app/api/delivery/otp/send`

This folder contains the endpoint that generates and emails the delivery OTP.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- accept an `orderId`
- load the order and related user
- generate a 4-digit OTP
- save it on the order
- send the OTP to the user by email

