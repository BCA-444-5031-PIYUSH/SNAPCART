# `src/lib`

This folder holds infrastructure helpers and third-party service integrations.

## Files

- `db.ts`: MongoDB connection bootstrap with global connection caching
- `cloudinary.ts`: uploads form-submitted image blobs to Cloudinary
- `mailer.ts`: Nodemailer transport and send helper
- `socket.ts`: singleton socket.io client connector for the browser
- `emitEventHandler.ts`: forwards server-side events to the external socket server

## Architectural Role

`lib` centralizes external-system glue so routes and components stay focused on business logic.

