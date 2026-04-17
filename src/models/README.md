# `src/models`

This folder defines the persistent domain model for Snapcart using Mongoose.

## Models

### `user.model.ts`

Stores identity, role, mobile number, image, location, socket ID, and online state.

### `grocery.model.ts`

Stores product catalog items such as name, category, price, unit, and image.

### `order.model.ts`

Stores order items, payment state, total amount, delivery address, assignment references, status, OTP, and delivery completion metadata.

### `deliveryAssignment.model.ts`

Stores delivery broadcast state, recipient delivery workers, accepted worker, and assignment lifecycle.

### `message.model.ts`

Stores order-room chat messages exchanged between user and delivery worker.

