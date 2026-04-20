# TaxSafar Frontend

TaxSafar is a React-based frontend for a tax and compliance services platform.  
The project currently includes a marketing-focused home page, reusable section components, and a modern login/register UI.

## Project Structure

- `client/` - Main Vite + React application
- `client/src/components/` - Reusable UI blocks (Navbar, Hero, Services, Testimonials, Footer, etc.)
- `client/src/pages/` - Route-level pages (`HomePage`, `LoginPage`)

## Current Features

- Responsive landing page with:
  - Hero section and service highlights
  - Business stats and trust indicators
  - Detailed service cards for tax/compliance offerings
  - Testimonials and call-to-action sections
- Sticky navbar with mobile menu and smooth-scroll section links
- Authentication page UI with:
  - Login/Register tab switch
  - Password visibility toggle
  - Social login buttons (UI only)

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- ESLint 9

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Installation

```bash
cd client
npm install
```

### Run Development Server

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`) where the app can be viewed.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint the Code

```bash
npm run lint
```

## Routes

- `/` - Home page
- `/login` - Login/Register page

## Notes

- The authentication flow is currently frontend-only (no backend/API integration yet).
- Service and branding content is tailored for the TaxSafar business use case.
