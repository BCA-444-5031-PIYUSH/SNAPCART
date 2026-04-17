# `src/components`

This folder contains the interactive UI layer of Snapcart.

## Component Groups

### Shell and Shared Layout

- `Nav.tsx`: top navigation with role-aware actions
- `Footer.tsx`: footer content and links

### Shopper Experience

- `HeroSection.tsx`: rotating hero banner
- `CategorySlider.tsx`: category explorer
- `GroceryItemCard.tsx`: product tile with cart actions
- `UserDashboard.tsx`: shopper home surface
- `UserOrderCard.tsx`: order-history card
- `CheckoutMap.tsx`: draggable address selector
- `LiveMap.tsx`: live tracking map

### Authentication and Onboarding

- `Welcome.tsx`: first step of registration
- `RegisterForm.tsx`: registration form
- `EditRoleMobile.tsx`: role/mobile completion

### Admin Experience

- `AdminDashboard.tsx`: server-side metrics collector
- `AdminDashboardClient.tsx`: dashboard charts and summary cards
- `AdminOrderCard.tsx`: admin order inspector and status updater

### Delivery Operations

- `DeliveryBoy.tsx`: server-side entry point for rider dashboard
- `DeliveryBoyDashboard.tsx`: assignments, live delivery, OTP, and earnings view
- `DeliveryChat.tsx`: rider-side chat interface
- `GeoUpdater.tsx`: location emission utility

## Design Notes

Most components here are feature-oriented rather than heavily abstracted. That makes the folder approachable for an MVP and keeps feature behavior near the UI that triggers it.

