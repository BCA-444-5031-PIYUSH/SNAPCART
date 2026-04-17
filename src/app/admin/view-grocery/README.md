# `src/app/admin/view-grocery`

This folder contains the admin page for browsing, editing, and deleting grocery items.

## File

- `page.tsx`: shows catalog entries and opens edit/delete controls

## Responsibilities

- fetch grocery data from `/api/admin/get-groceries`
- filter the grocery list by name or category
- open a modal editor
- upload replacement images if needed
- call edit and delete API routes

## Connected Backend

- `/api/admin/get-groceries`
- `/api/admin/edit-grocery`
- `/api/admin/delete-grocery`

