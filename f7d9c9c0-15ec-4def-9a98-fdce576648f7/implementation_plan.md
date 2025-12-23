# Implementation Plan - Portfolio Website

Build a professional, full-stack portfolio website for Siddhesh Nikam using React (Frontend) and Express.js (Backend), matching the provided JPG design.

## User Review Required

> [!IMPORTANT]
> - **Font Selection**: I will use 'Outfit' or 'Inter' from Google Fonts to match the modern aesthetic in the design.
> - **Color Palette**: I will extract colors directly from the JPG: Cream (#FDFBF0), Navy (#1F3A44), and Gold (#E9A844).
> - **Storage**: I will start with a local JSON file storage for projects and contact messages for easy portability, but with a structure that can be easily swapped for MongoDB.

## Proposed Changes

### [Backend] Node.js & Express
The backend will handle the contact form submissions and serve project data.

#### [NEW] [package.json](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/backend/package.json)
#### [NEW] [server.js](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/backend/server.js)
#### [NEW] [routes/api.js](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/backend/routes/api.js)

---

### [Frontend] React & Tailwind CSS
A modern, responsive UI with smooth animations.

#### [NEW] [tailwind.config.js](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/tailwind.config.js)
- Define custom colors and fonts.

#### [NEW] [src/components/Hero.jsx](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/src/components/Hero.jsx)
- Recreate the complex layout from the JPG including the circular image, experience badge, and social icons.

#### [NEW] [src/components/Header.jsx](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/src/components/Header.jsx)
#### [NEW] [src/components/Services.jsx](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/src/components/Services.jsx)
#### [NEW] [src/components/Projects.jsx](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/src/components/Projects.jsx)
#### [NEW] [src/components/Contact.jsx](file:///x:/SIDDHESH/Siddhesh%20Nikam/Coding/Personal%20portfolio%20website/frontend/src/components/Contact.jsx)

---

## Verification Plan

### Automated Tests
- `npm run lint` for both frontend and backend.
- Smoke test of API endpoints using `curl` or browser.

### Manual Verification
- Verify responsiveness on mobile, tablet, and desktop views.
- Test contact form submission and check if data is saved.
- Click "Download CV" to ensure the PDF downloads correctly.
- Check animations for smoothness on scroll and hover.
