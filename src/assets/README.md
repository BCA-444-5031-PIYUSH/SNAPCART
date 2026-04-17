# `src/assets`

This folder stores importable media assets that are bundled through the application code.

## Files

- `google.png`: used in login and registration flows for Google sign-in UI

## Difference From `public`

Use `src/assets` when an asset should be imported directly inside React components with bundler awareness.

Use `public` when an asset should be served as a plain static file by path.

