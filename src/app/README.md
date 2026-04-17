# `src/app`

This folder is the routing backbone of Snapcart.

## Responsibilities

- defines visible pages
- provides the root layout and global CSS
- contains App Router API handlers
- separates user-facing routes from backend route handlers in a Next.js-native way

## Important Files

- `layout.tsx`: wraps the app with auth and Redux providers
- `globals.css`: global Tailwind and utility styles
- `page.tsx`: central role-switching home route

## Major Route Areas

- [admin/README.md](admin/README.md)
- [api/README.md](api/README.md)
- [login/README.md](login/README.md)
- [register/README.md](register/README.md)
- [unauthorized/README.md](unauthorized/README.md)
- [user/README.md](user/README.md)
