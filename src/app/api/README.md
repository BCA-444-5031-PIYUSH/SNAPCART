# `src/app/api`

This folder contains the server-side HTTP interface for Snapcart.

## Why It Exists

The UI layer does not talk to MongoDB or third-party services directly. Instead, components and pages call these route handlers, which perform:

- validation
- database reads and writes
- side effects such as email, payments, and socket notifications

## API Groups

- [admin/README.md](admin/README.md)
- [auth/README.md](auth/README.md)
- [chat/README.md](chat/README.md)
- [check-for-admin/README.md](check-for-admin/README.md)
- [delivery/README.md](delivery/README.md)
- [me/README.md](me/README.md)
- [socket/README.md](socket/README.md)
- [user/README.md](user/README.md)

## Design Observation

This folder is the most important folder for production hardening. It already contains the core business endpoints, but it is also where authorization, validation, and lifecycle guarantees need to be strongest.

