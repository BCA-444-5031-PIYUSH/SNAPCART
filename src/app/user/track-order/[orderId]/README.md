# `src/app/user/track-order/[orderId]`

This folder contains the live order-tracking page for a specific order.

## File

- `page.tsx`: renders live map tracking and chat for one order

## Responsibilities

- fetch the order by ID
- derive user and delivery partner coordinates
- subscribe to live delivery-location socket events
- join the order chat room
- fetch chat history
- send live messages
- request AI-generated reply suggestions

## Connected Systems

- `/api/user/get-order/[orderId]`
- `/api/chat/messages`
- socket events through `src/lib/socket.ts`
- `src/components/LiveMap.tsx`

