# Admin Dashboard Implementation Plan

## 1. Visual Design Philosophy
To achieve a "high-end and professional" look, we will adhere to the following design principles:
- **Glassmorphism & Depth:** Subtle layering using shadows and blurs to separate content hierarchy.
- **Data Density Control:** Avoid clutter. Use "progressive disclosure" (expandable rows, tabs) for detailed data.
- **Premium Palette:** Use a base of Slate-50/100 (light mode) and Slate-900 (dark mode) with specific accent colors (Emerald for success/finance, Blue for operational status, Amber for warnings).
- **Typography:** clean sans-serif (Inter) with varying weights to denote importance. All tabular numbers should be monospaced for readability.

## 2. Key Dashboard Sections

### A. **Dashboard Overview (Home)**
A high-level command center with real-time operational metrics.
- **Top Cards:**
    - **Total Revenue:** Gross earnings with % growth vs last month (Sparkline graph).
    - **Active Trips:** Live count of rides currently in progress.
    - **Online Drivers:** Number of drivers currently available.
    - **Pending Approvals:** Urgent action items (Driver documents needing review).
- **Charts:**
    - **Revenue vs Payouts:** Line chart comparing incoming vs outgoing money.
    - **Trip Volume:** Bar chart showing peak hours/days.
- **Heatmap (Mini):** Reduced version of the live map showing high-demand zones.

### B. **User Management**
Split into two distinct but similar views for **Riders** and **Drivers**.
- **Driver Table Columns:**
    - **Profile:** (Avatar + Name + ID)
    - **Status:** (Badge: Online/Offline/Blocked)
    - **Verification:** (Badge: Verified/Pending/Rejected)
    - **Vehicle:** (Car Model + License Plate)
    - **Rating:** (Star Icon + 4.8)
    - **Total Trips:** (Number)
    - **Earnings:** (Currency)
    - **Actions:** (View Profile, Block, Verify)
- **Rider Table Columns:**
    - **Profile:** (Avatar + Name)
    - **Status:** (Active/Suspended)
    - **Rating:** (User rating if applicable)
    - **Total Spent:** (LTV)
    - **Last Ride:** (Date)

### C. **Trip Management**
A detailed log of all bookings.
- **Columns:**
    - **Trip ID:** (Clickable for details)
    - **Route:** (Pickup -> Dropoff with visual connector)
    - **Status:** (Completed/Cancelled/Ongoing)
    - **Driver & Rider:** (Linked profiles)
    - **Fare:** (Amount + Payment Method icon)
    - **Date/Time:** (Timestamp)
- **Filters:** Date Range, Status, Payment Method.

### D. **Financial Center**
- **Payouts:** List of driver withdrawal requests.
- **Commission:** Global settings for platform fee %.
- **Transaction Log:** Audit trail of every dollar moving through the system.

### E. **Support & Disputes**
- **Ticket System:** Users reporting issues (Lost item, Rude behavior).
- **Columns:** Ticket ID, Type, User, Priority (Low/High/Critical), Status (Open/Resolved).

## 3. Technology & Components
- **Framework:** Next.js (already in use).
- **Styling:** Tailwind CSS (consistent with current stack).
- **Icons:** Lucide React (clean, professional strokes).
- **Charts:** Recharts (responsive, customizable).
- **Maps:** Leaflet (for live tracking visuals).
- **State Management:** React Context or straight Hooks for simple admin state.

## 4. Proposed Layout Structure
```typescript
// Layout Wrapper
<AdminLayout>
  <Sidebar>
    // Navigation items
  </Sidebar>
  <Header>
    // Search, Notifications, Admin Profile
  </Header>
  <MainContent>
    // Page specific content
  </MainContent>
</AdminLayout>
```

## 5. Next Steps for Implementation
1.  **Refine Navigation:** Update Sidebar with new Admin links.
2.  **Build "Overview" Page:** Implement stats cards and main chart.
3.  **Enhance "Drivers" Page:** Build the Data Grid with sorting/filtering.
4.  **Backend Integration:** Ensure API routes exist for fetching aggregate admin data.
