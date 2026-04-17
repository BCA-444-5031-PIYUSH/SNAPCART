# `src/app/user/cart`

This folder contains the cart page.

## File

- `page.tsx`: renders cart contents and pricing summary

## Responsibilities

- read cart items and totals from Redux
- change item quantity
- remove items
- navigate the user to checkout

## State Dependency

This page depends almost entirely on `src/redux/cartSlice.ts`.

