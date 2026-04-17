# `src/app/admin/add-grocery`

This folder contains the page for creating new grocery catalog entries.

## File

- `page.tsx`: renders the grocery creation form

## Responsibilities

- collect grocery name, category, unit, price, and image
- preview the selected image in the browser
- upload the final form as `FormData`
- call `/api/admin/add-grocery`

## Connected Backend

- API route: `src/app/api/admin/add-grocery/route.ts`
- media upload helper: `src/lib/cloudinary.ts`
- data model: `src/models/grocery.model.ts`

## Business Meaning

This page is the admin entry point for growing the product catalog.

