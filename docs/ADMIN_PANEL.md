# Admin Panel Documentation

## 1. Overview
The Admin Panel is the central command center for D-Drive, providing administrators with tools to oversee platform operations, manage users, track financial health, and ensure service quality. It features a modern, high-end design with **Glassmorphism** effects, **Dynamic Charts**, and **Real-time Indicators**.

---

## 2. Navigation & Sidebar Structure
The sidebar is designed for quick access to core management areas, with a clear hierarchy between high-level overviews and role-specific management.

### Sidebar Hierarchy
- **[Icon] Dashboard** (`/admin`) -> Global operational overview.
- **[Icon] Drivers** (`/admin/drivers`) -> Fleet management and status tracking.
    - **Verification** (`/admin/verifications?type=driver`) -> Document review queue.
    - **Trips** (`/admin/bookings?type=driver`) -> Driver-centric booking history.
    - **Financial** (`/admin/financials?type=driver`) -> Earnings and payout status.
    - **Analytics** (`/admin/analytics?type=driver`) -> Performance & supply trends.
- **[Icon] Riders** (`/admin/users`) -> Customer management and LTV tracking.
    - **Verification** (`/admin/verifications?type=rider`) -> User account status.
    - **Trips** (`/admin/bookings?type=rider`) -> Booking history & retention.
    - **Financial** (`/admin/financials?type=rider`) -> Spending & wallet analytics.
    - **Analytics** (`/admin/analytics?type=rider`) -> User growth & demand patterns.
- **[Icon] Support** (`/admin/support`) -> Ticket management and dispute resolution.
- **[Icon] Settings** (`/admin/settings`) -> Platform-wide configuration.

---

## 3. Core Page Breakdown

### A. Dashboard Overview (`/admin/index.tsx`)
The primary entry point showing real-time health metrics of the platform.

#### Indicators & Key Metrics (StatCards)
- **Total Revenue**: Gross earnings with percentage growth and sparkline graph.
- **Active Trips**: Live count of rides currently in progress.
- **Online Drivers**: Real-time count of available and busy drivers.
- **Pending Approvals**: Number of driver applications awaiting review.

#### UI Components & Plots
- **Enhanced Chart**: A multi-timeline line/bar chart (Weekly, Monthly, Yearly) visualizing revenue and trip volume using `Recharts`.
- **Activity Feed**: Scrollable list of recent system events (e.g., "Alice Johnson requested a ride").
- **User Distribution**: Visual breakdown of Riders vs. Drivers.
- **Active Drivers Map**: Mini-heatmap showing current driver locations and demand zones.

---

### B. Driver Management (`/admin/drivers.tsx`)
Comprehensive list and management interface for the driver fleet.

#### UI Components
- **Data Table**: Filterable and searchable grid showing Profile (Avatar/Name), Status (Online/Offline/Blocked), Verification Badge, Vehicle Info, and Ratings.
- **Driver Detail Modal**: Extended profile view including:
    - Personal & Contact Details.
    - Vehicle Documentation.
    - Performance Stats (Total Trips, Lifetime Earnings).
    - Recent Trip History.
- **Chat Modal**: Direct communication interface for admin-to-driver support.

#### Action Buttons
- **Approve/Verify**: One-click verification for new drivers.
- **Block/Unblock**: Immediate suspension of driver access.
- **Message**: Trigger the Chat interface.

---

### C. Trip Management (`/admin/bookings.tsx`)
Detailed log of every booking attempt and completed ride on the platform.

#### Filters & Search
- **Status Filter**: Pending, Accepted, In Progress, Completed, Cancelled.
- **Type Filter**: Driver-initiated vs. Rider-initiated queries.
- **Search**: Search by Trip ID, Driver Name, or Rider Name.

#### Indicators & Sections
- **Trip Status Badges**: Color-coded indicators for ride states (Emerald: Completed, Blue: Ongoing, Red: Cancelled).
- **Exceptions Panel**: Highlights potential issues such as "Long Wait Times" or "Frequent Cancellations" in specific zones.
- **Route Tracking**: Breakdown of Pickup and Dropoff addresses with fare calculation details.

---

### D. Verification Center (`/admin/verifications.tsx`)
A dedicated workflow for reviewing legal documents and vehicle registrations.

#### Workflow Components
- **Pending Queue**: Cards representing users awaiting verification.
- **Document Viewer**: Interactive preview of uploaded IDs, Licenses, and RC papers.
- **Action Suite**:
    - **Approve**: Mark as verified.
    - **Reject**: Trigger a rejection modal to specify missing info or invalid documents.
- **Stats Card**: Breakdown of Pending vs. Verified vs. Rejected requests.

---

### E. Financial Center (`/admin/financials.tsx`)
Management of platform revenue, driver payouts, and commissions.

#### UI Components
- **Payouts Queue**: List of pending withdrawal requests from drivers.
- **Transaction Audit Log**: Complete history of every financial movement (Booking Fares, Commissions, Payouts).
- **Platform Fee Control**: Global setting for adjusting commission percentages.
- **Stat Cards**: Total Payouts, Platform Net Profit, Pending Settlements.

---

### F. Authentication & Onboarding
The admin portal includes dedicated flows for secure access and first-time entry.
- **Admin Login (`/admin/login.tsx`)**: Minimalist login form with multi-factor authentication (optional) and role-based redirect logic.
- **Admin Welcome (`/admin/welcome.tsx`)**: A premium splash screen for first-time login sessions, highlighting core administrative capabilities (User Management, Analytics) and directing users to the main dashboard.

---

## 4. Technical Infrastructure

### UI Library & Elements
- **Icons**: `Lucide-React` for professional iconography and `Iconly` for a premium look.
- **Charts**: `Recharts` for all data visualizations.
- **Layout**: `AdminLayout` with a persistent sidebar and responsive `AdminHeader`.
- **Transitions**: `Framer Motion` for smooth modal openings and list animations.

### API Endpoints (Admin Service)
The following endpoints under the `/admin` prefix power the panel:

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/admin/dashboard/stats` | GET | Fetches all overview metrics and chart data. |
| `/admin/users` | GET | Generic user list (supports `role=driver` or `role=rider`). |
| `/admin/users/[id]` | GET/PUT | CRUD operations for specific users. |
| `/admin/users/[id]/block` | PUT | Suspends a user account. |
| `/admin/bookings` | GET | Retrieves the trip log with filters. |
| `/admin/documents` | GET | Fetches pending verification requests. |
| `/admin/documents/[id]/verify` | POST | Approves a document. |
| `/admin/transactions` | GET | Pulls the platform's financial history. |

---

## 5. Visual Theme Reference
- **Primary Admin Color**: `#312e81` (Indigo)
- **Driver Accent**: `#2563eb` (Blue)
- **Rider Accent**: `#0d9488` (Teal)
- **Status Colors**: Success: Emerald-500, Warning: Amber-500, Danger: Red-500.
