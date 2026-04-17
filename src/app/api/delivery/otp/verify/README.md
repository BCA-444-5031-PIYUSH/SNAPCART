# `src/app/api/delivery/otp/verify`

This folder contains the endpoint that verifies the OTP at delivery completion time.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- accept `orderId` and `otp`
- load the order
- verify the OTP
- mark the order as delivered
- set delivery verification and delivered timestamp
- emit order-status updates
- mark the assignment as completed

