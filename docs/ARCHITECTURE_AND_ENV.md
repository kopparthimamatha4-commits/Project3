# TechWorth Rides - Comprehensive Architecture & Environment Guide

**Version:** 1.1
**Last Updated:** November 2025

This document is the **single source of truth** for the TechWorth Rides engineering team. It details the project structure, the purpose of every file and folder, the technology stack, and the exact environment configuration required to run the application.

---

## 1. Technology Stack & Tools

We have chosen a modern, scalable, and type-safe stack to ensure performance and maintainability.

### **Core Stack**
- **Monorepo**: Managed via npm workspaces. Keeps Frontend and Backend in sync in one repository.
- **Language**: **TypeScript** (v5+). Used everywhere. It adds static typing to JavaScript, preventing 90% of runtime errors (e.g., `undefined` is not a function).
- **Package Manager**: **npm**. Standard Node.js package manager.

### **Frontend (`packages/frontend`)**
- **Framework**: **Next.js** (v14+).
    - *Why?* Provides Server-Side Rendering (SSR) for fast initial loads and SEO, plus built-in routing.
- **UI Library**: **React** (v18+). Component-based UI development.
- **Styling**: **Tailwind CSS**. Utility-first CSS. Allows rapid UI building without writing custom `.css` files.
- **State Management**: **Context API** (for Auth) + **React Hooks**. Simple and effective for our current scale.
- **Maps**: **Google Maps JavaScript API**. For rendering interactive maps.

### **Backend (`packages/backend`)**
- **Runtime**: **Node.js**. Fast, non-blocking I/O, perfect for real-time apps.
- **Framework**: **Express.js**. Minimalist web framework for building REST APIs.
- **Real-time**: **Socket.io**. Enables bi-directional communication (Server <-> Client) for live driver tracking.
- **Database**: **MongoDB** (Recommended) or PostgreSQL. Flexible schema for storing users, bookings, and location data.

### **Infrastructure & DevOps**
- **Docker**: Containerization. Ensures the app runs the same on your laptop as it does on the production server.
- **GitHub Actions**: CI/CD. Automatically runs tests and builds the app when you push code.

---

## 2. Project Structure & File Purpose

### **Root Directory (`D-Drive/`)**
| File / Folder | Purpose |
| :--- | :--- |
| `packages/` | Contains the individual applications (monorepo workspaces). |
| `infra/` | Infrastructure configuration (Docker Compose, Nginx configs). |
| `docs/` | Project documentation (Architecture, API specs, Design system). |
| `.github/` | GitHub configuration (CI workflows, Issue templates). |
| `package.json` | Root configuration. Defines the workspaces (`packages/*`). |

---

### **Frontend (`packages/frontend`)**

This is the User Interface application for Riders, Drivers, and Admins.

#### **Configuration Files**
- **`package.json`**: Dependencies list. Run `npm install` to install these.
- **`tsconfig.json`**: TypeScript configuration. Defines how TS code is compiled to JS.
- **`next.config.js`**: Next.js settings. Configures image domains, rewrites, and build settings.
- **`tailwind.config.ts`**: Tailwind settings. Defines custom colors, fonts, and theme extensions.
- **`.env.local`**: **[SECRET]** Local environment variables. **DO NOT COMMIT**.

#### **Source Code (`src/`)**
| Folder | Description |
| :--- | :--- |
| **`pages/`** | **Routing Layer.** <br> • `_app.tsx`: The root component. Wraps every page (Global styles, Providers). <br> • `index.tsx`: Landing page. <br> • `login.tsx`, `signup.tsx`: Auth pages. <br> • `rider/`, `driver/`, `admin/`: Nested routes for specific user roles. |
| **`components/`** | **UI Building Blocks.** <br> • `ui/`: Atomic components (Button, Input, Modal) - highly reusable. <br> • `layout/`: Structural components (Header, Footer, Sidebar). <br> • `map/`: Map-related components (MapView, LocationSearch). <br> • `rider/`, `driver/`: Feature-specific components (BookingCard, EarningsCard). |
| **`hooks/`** | **Logic Encapsulation.** <br> • `useAuth.ts`: Manages user session, login/logout functions. <br> • `useSocket.ts`: Handles Socket.io connection and event listeners. <br> • `useBooking.ts`: Logic for creating and managing bookings. |
| **`services/`** | **External Communication.** <br> • `api.ts`: Axios/Fetch wrapper. Handles base URLs and auth headers. <br> • `auth.service.ts`: API calls for authentication. <br> • `booking.service.ts`: API calls for booking operations. |
| **`context/`** | **Global State.** <br> • `AuthContext.tsx`: Provides the `user` object to the entire app tree. |
| **`styles/`** | **Global Styles.** <br> • `globals.css`: Imports Tailwind directives and sets base styles. |
| **`types/`** | **TypeScript Definitions.** <br> • `index.d.ts`: Shared type definitions (User, Booking, Vehicle interfaces). |
| **`utils/`** | **Helper Functions.** <br> • `format.ts`: Date and currency formatting utilities. |

#### **Assets (`public/`)**
- `assets/images/`: Static images (logos, banners).
- `assets/icons/`: SVG icons or sprites.
- `favicon.ico`: The browser tab icon.

---

### **Backend (`packages/backend`)**

This is the API Server and Real-time Engine.

#### **Configuration Files**
- **`package.json`**: Backend dependencies (Express, Socket.io, Mongoose/Prisma).
- **`tsconfig.json`**: TypeScript configuration for the server.
- **`.env`**: **[SECRET]** Server-side environment variables. **DO NOT COMMIT**.

#### **Source Code (`src/`)**
| Folder | Description |
| :--- | :--- |
| **`index.ts`** | **Application Entry Point.** Initializes the HTTP server and Socket.io server. |
| **`app.ts`** | **Express Setup.** Configures middleware (CORS, Body Parser) and mounts routes. |
| **`routes/`** | **API Route Definitions.** <br> • `auth.routes.ts`: `POST /login`, `POST /signup`. <br> • `booking.routes.ts`: `POST /create`, `GET /:id`. <br> • `driver.routes.ts`: `GET /nearby`. |
| **`controllers/`** | **Request Handlers.** Receives Request -> Validates -> Calls Service -> Sends Response. <br> • `auth.controller.ts`, `booking.controller.ts`. |
| **`services/`** | **Business Logic.** <br> • `auth.service.ts`: Hashes passwords, generates JWTs. <br> • `booking.service.ts`: Calculates fares, matches drivers, saves to DB. |
| **`models/`** | **Data Models.** <br> • `user.model.ts`: Schema definition for Users. <br> • `booking.model.ts`: Schema definition for Bookings. |
| **`sockets/`** | **Real-time Logic.** <br> • `location.socket.ts`: Handles `updateLocation` events from drivers. |
| **`utils/`** | **Utilities.** <br> • `logger.ts`: Centralized logging. |
| **`config/`** | **Configuration.** <br> • `index.ts`: Centralized config object reading from `.env`. |

---

## 3. Environment Variables & Requirements

To run the application, you must configure these variables.

### **Prerequisites**
1.  **Node.js**: v18 or higher.
2.  **npm**: v9 or higher.
3.  **Docker Desktop** (Optional, for containerized DB).

### **A. Frontend Variables (`packages/frontend/.env.local`)**

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend API. | `http://localhost:4000/api` |
| `NEXT_PUBLIC_SOCKET_URL` | URL for the Socket.io server. | `http://localhost:4000` |
| `NEXT_PUBLIC_GOOGLE_MAPS_KEY` | **Required**. Google Maps JS API Key. <br> *Get from Google Cloud Console.* | `AIzaSy...` |

### **B. Backend Variables (`packages/backend/.env`)**

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `PORT` | Port the server listens on. | `4000` |
| `DATABASE_URL` | Connection string for MongoDB or Postgres. | `mongodb://localhost:27017/ddrive` |
| `JWT_SECRET` | **Critical**. Random string used to sign auth tokens. | `super_secret_key_123` |
| `GOOGLE_MAPS_SERVER_KEY` | **Required**. Google Maps API Key for server-side calls (Distance Matrix). | `AIzaSy...` |
| `STRIPE_SECRET_KEY` | (Future) Stripe Secret Key for payments. | `sk_test_...` |
| `ADMIN_EMAIL` | Email for the initial Super Admin account. | `admin@techworth.com` |

---

## 4. Assets Management

- **Images**: Store high-res images in `packages/frontend/public/assets/images`. Use WebP format where possible for performance.
- **Icons**: Use SVG components where possible (in `src/components/ui/Icon.tsx`). For static icons, use `packages/frontend/public/assets/icons`.

---

## 5. Development Workflow

1.  **Clone Repo**: `git clone <repo-url>`
2.  **Install Dependencies**: Run `npm install` in the root directory (installs for all packages).
3.  **Setup Env**: Copy `.env.example` to `.env` in both frontend and backend folders and fill in values.
4.  **Start Backend**: `cd packages/backend && npm run dev`
5.  **Start Frontend**: `cd packages/frontend && npm run dev`
6.  **Access**: Open `http://localhost:3000` in your browser.
