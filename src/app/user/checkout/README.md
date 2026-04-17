# `src/app/user/checkout`

This folder contains the checkout page.

## File

- `page.tsx`: collects address, location, and payment selection

## Responsibilities

- pull cart totals and user profile from Redux
- prefill name and mobile when available
- read current geolocation from the browser
- reverse-geocode coordinates into a human-readable address
- allow location search through OpenStreetMap
- allow draggable map adjustment
- place COD order or start Stripe checkout

## Important Couplings

- `src/components/CheckoutMap.tsx`
- `/api/user/order`
- `/api/user/payment`

## Business Meaning

This page is where browsing becomes a transaction.

