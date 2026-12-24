# Airbnb listing page

**React · Vite · CSS**　/　[Open the demo](https://airbnb-clone-azure-two.vercel.app)

A frontend study of a single property listing. The main interaction is moving from a compact gallery into a photo tour and then into a full-size image without leaving the page.

## Try the gallery

1. Browse the listing and open the photo tour.
2. Select a photo. Use **←** and **→** to move between images.
3. Press **Esc** to close the overlay and return to the listing.

The reservation card is a UI component. This project uses local listing data and does not process bookings or payments.

## How the interface fits together

| Source | Responsibility |
| --- | --- |
| [ListingPage](src/pages/ListingPage.jsx) | Tracks the active photo index, tour visibility, save state and navigation. |
| [PhotoOverlays](src/components/PhotoOverlays.jsx) | Renders the tour and lightbox and handles keyboard navigation. |
| [Listing data](src/data) | Supplies the property and photo information used across components. |
| [Styles](src/styles.css) | Defines the page layout and component presentation. |

## Run locally

With a recent Node.js LTS release and npm, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to generate the production bundle in `dist/`.

Independent educational project. Airbnb is a trademark of its respective owner.
