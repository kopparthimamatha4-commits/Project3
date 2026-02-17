# DDrive Application Routing & API Documentation

This document outlines the complete application flow, including button actions, routings, redirections, and backend API endpoints with estimated processing times.

## 1. Landing Page Navigation (Public)
| Component / Button | Action Type | Target Route | Logic Explanation | Load Time (Est.) |
| :--- | :--- | :--- | :--- | :--- |
| **Hero: "Book a Driver"** | Redirection | `/signup?role=rider` | Directly skips role selection and opens the Rider Registration form using URL parameters. | **~300ms** |
| **Hero: "Become a Driver"** | Redirection | `/signup?role=driver` | Directly skips role selection and opens the Driver Registration form using URL parameters. | **~300ms** |
| **Navbar: "Login"** | Redirection | `/login` | Routes user to the authentication entry point. | **~400ms** |
| **Top Services: "Daily"** | Interaction | Dashboard View | Switches local dashboard state to 'Daily' ride mode. | **Instant** |
| **Footer: "Help Center"** | Redirection | `/help` | External or internal routing to support documentation. | **~500ms** |

---

## 2. Authentication Flow (Security)
| User Action | Method | API Endpoint | Logic Explanation | Final Redirect | Time |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Login Attempt** | `POST` | `/api/auth/login` | Verifies email/password, generates JWT, and fetches user profile. | `/rider/dashboard` or `/driver/dashboard` | **0.8s - 1.2s** |
| **Account Creation** | `POST` | `/api/auth/register` | Creates a new user record and an associated empty profile based on role. | `/profile-setup` | **1.2s - 2.0s** |
| **OTP Verification** | `POST` | `/api/auth/verify` | Validates mobile/email OTP for account activation. | Login / Dashboard | **0.6s - 1.0s** |
| **Logout** | `GET` | (Client-side) | Clears LocalStorage (Token/User) and resets AuthContext. | `/login` | **~200ms** |

---

## 3. Rider Dashboard (Core Flow)
| Button / Trigger | Method | API Endpoint | Redirection / Logic | Map State Change | Time |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Enter Destination**| `POST` | `/api/trips/estimate` | Debounced input triggers fare calculation and ETA. | Draws **Route Line** | **0.5s** |
| **"Find Driver"** | `POST` | `/api/trips` | Creates a `REQUESTED` trip record and notifies nearby drivers via Sockets. | **Searching Animation** | **0.8s** |
| **Cancel Request** | `POST` | `/api/trips/:id/cancel`| Sets status to `CANCELLED`. Informs assigned driver if any. | Returns to **IDLE Map**| **0.4s** |
| **Top Places Icon** | Interaction | Dashboard View | Populates destination and switches to `ROUTE_PREVIEW`. | Zooms to **Dropoff** | **Instant** |
| **"Pay Now"** | `POST` | `/api/trips/:id/pay` | Initiates transaction process. | Shows **Receipt UI** | **1.0s - 1.5s** |

---

## 4. Driver Dashboard (Operation)
| Button / Trigger | Method | API Endpoint | Redirection / Logic | UI Update | Time |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **"Go Online"** | `PUT` | `/api/driver/status`| Updates driver availability to `online` in DB. | Removes **Overlay Dim** | **0.4s** |
| **"Accept"** | `POST` | `/api/trips/:id/accept`| Associates driver with trip via ID. Switches status to `ACCEPTED`. | Shows **Pickup Path** | **0.7s** |
| **"Arrived"** | `POST` | `/api/trips/:id/arrived`| Informs rider via Socket that driver is at pickup. | Prompts **OTP Entry** | **0.5s** |
| **"Start Ride"** | `POST` | `/api/trips/:id/start` | Validates OTP and sets status to `RIDE_STARTED`. | Shows **Trip Stats** | **0.6s** |
| **"End Ride"** | `POST` | `/api/trips/:id/arrived`| Changes status to `ARRIVED_AT_DESTINATION`. | Shows **Collect Cash** | **0.5s** |

---

## 5. System State Management (Initial Load)
When the application (Rider/Driver) first loads or refreshes, it executes the following logic:

1.  **Auth Token Check**: Checks `localStorage` for JWT. (Time: **<10ms**)
2.  **State Sync**: Calls `GET /api/trips/state/:userId`. (Time: **0.5s**)
    - If `ride` exists: Map backend status to frontend view (e.g., `REQUESTED` -> `FINDING_DRIVER`).
    - If no `ride`: Redirect to `IDLE` view.
3.  **Profile Refresh**: Calls `GET /api/user/profile`. (Time: **0.4s**)

**Total Interactive Time (TTI): ~1.2s**

---

## 5. Secondary Features & Account Management
| Component / Action | Method | API Endpoint | Logic Explanation | Load Time |
| :--- | :--- | :--- | :--- | :--- |
| **Saved Places (Add)** | `POST` | `/api/user/:id/saved-places` | Persists favorite locations (Home/Office) to user profile. | **~0.6s** |
| **Wallet Top-up** | `POST` | `/api/user/:id/wallet/add` | Simulates/Processes payment to add credits to platform wallet. | **~1.2s** |
| **Vehicle Add** | `POST` | `/api/user/:id/vehicles` | Uploads RC and Vehicle images to Cloudinary + DB ref. | **~2.5s (Data)** |
| **Delete Saved Place**| `DELETE`| `/api/user/:id/saved-places/:pid`| Removes location from profile. | **~0.4s** |
| **Profile Image** | `PUT` | `/api/user/:id/profile` | Updates avatar using multipart form data. | **~1.5s** |

---

## 6. Optimization & Performance Summary
- **Routing**: Next.js Prefetching is used on all Nav links to ensure page transitions are sub-200ms once scripts are loaded.
- **Redirection**: Redirects are handled server-side where possible (Middleware) or via `router.replace` to prevent history bloat.
- **Loading States**: Skeleton screens (Glassmorphic) are used for all major UI cards during the ~0.5s API fetch window.
- **State Synchronization**: The **State Machine** in the backend ensures that if a user refreshes mid-trip, they are returned to exactly where they left off in <1s.
