# Traveller's International Gallery

A React web application that displays travel photographs and stamps from various international places visited by a woman traveller. The gallery shows between 4 and 8 jigsaw-style images per page.

## Features
- Gallery of travel images and stamps
- Responsive jigsaw-style layout
- Place names and stamps for each image
- Handles edge cases (too few/many images, image load errors)

## Folder Structure
- `/src/components` - React components (Gallery, ImageCard)
- `/src/data` - Data for images, places, and stamps
- `/src/assets/images` - Image and stamp assets

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```
3. Add your travel images and stamps to `/src/assets/images` and update `/src/data/travelImages.js` as needed.

## Documentation
See [../specs/001-travel-images-page/spec.md](../specs/001-travel-images-page/spec.md) and [../specs/001-travel-images-page/plan/step-by-step.md](../specs/001-travel-images-page/plan/step-by-step.md) for requirements and implementation plan.
