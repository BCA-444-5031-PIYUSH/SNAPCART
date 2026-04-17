# `src/app/api/chat/ai-suggestions`

This folder contains the endpoint that generates suggested replies for delivery chat.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- receive the last message and requester role
- build a prompt for a generative model
- call the Gemini API
- split the generated text into short suggestion strings

## Consumed By

- `src/components/DeliveryChat.tsx`
- `src/app/user/track-order/[orderId]/page.tsx`

