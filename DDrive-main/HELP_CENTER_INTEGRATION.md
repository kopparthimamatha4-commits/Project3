# Help Center - Full Stack Integration Documentation

## Overview
The Help Center page is now fully integrated with the backend, providing dynamic data retrieval and submission capabilities.

---

## Backend Implementation

### 1. Data Storage
**Location:** `packages/backend/data/`

#### help_center.json
Stores static help content:
- **topics**: Array of help topics with articles
- **faqs**: Frequently asked questions with answers
- **canned_responses**: Quick reply options for chat
- **inbox_templates**: Email templates for common issues

#### support_requests.json
Stores user submissions:
- Chat messages
- Email support requests
- Safety reports

---

### 2. API Endpoints

#### GET Endpoints
| Endpoint | Description | Returns |
|----------|-------------|---------|
| `GET /api/data/help` | Fetch all help center data | `{ topics, faqs, canned_responses, inbox_templates }` |

#### POST Endpoints
| Endpoint | Description | Payload | Response |
|----------|-------------|---------|----------|
| `POST /api/data/help/chat` | Submit chat message | `{ userId, message, timestamp }` | `{ success, requestId }` |
| `POST /api/data/help/email` | Submit email support | `{ userId, subject, body, timestamp }` | `{ success, requestId }` |
| `POST /api/data/help/safety` | Submit safety report | `{ userId, issueType, description, timestamp }` | `{ success, requestId, message }` |

---

### 3. Controllers
**File:** `packages/backend/src/controllers/dataController.ts`

Functions:
- `getHelpCenterData()` - Retrieves help center content
- `submitChatMessage()` - Saves chat messages to JSON store
- `submitEmailSupport()` - Saves email requests to JSON store
- `submitSafetyReport()` - Saves safety reports with high priority

---

### 4. Routes
**File:** `packages/backend/src/routes/dataRoutes.ts`

All routes are prefixed with `/api/data`
- Properly integrated into main app via `app.ts`
- CORS enabled for frontend access

---

## Frontend Implementation

### 1. Main Component
**File:** `packages/frontend/src/pages/rider/help.tsx`

#### State Management
- `data`: Stores fetched help center content
- `activeModal`: Controls which modal is open (CHAT, CALL, EMAIL, SAFETY, NONE)
- `chatMessages`: Array of chat conversation history
- `emailSubject`, `emailBody`: Email form state
- `safetyIssueType`, `safetyDescription`: Safety report form state
- `expandedFaqId`: Tracks which FAQ is expanded

#### Data Fetching
```typescript
useEffect(() => {
    const fetchHelpData = async () => {
        const result = await api.get('/data/help');
        setData(result);
    };
    fetchHelpData();
}, []);
```

---

### 2. Interactive Features

#### Live Chat Modal
- **Bot Logic**: Responds to keywords (ride, pay, cancel, hello)
- **Quick Replies**: Pre-defined buttons for common queries
- **Message History**: Stores conversation during session
- **Square Design**: Minimalist, no rounded corners

#### Call Support Modal
- **WhatsApp Call**: Opens WhatsApp with business number
- **Direct Phone Call**: Uses `tel:` protocol
- **Square Icons**: Consistent minimalist design

#### Email Support Modal
- **Template Selection**: Pre-filled subjects and bodies
- **Backend Submission**: Saves request before opening mail client
- **Mail Client Integration**: Opens default email app with pre-filled content
- **API Integration**: Calls `POST /api/data/help/email`

#### Safety Report Modal
- **Issue Types**: Predefined categories (Accident, Harassment, etc.)
- **Urgent Priority**: Backend marks as high priority
- **Required Fields**: Validates issue type and description
- **API Integration**: Calls `POST /api/data/help/safety`
- **User Feedback**: Shows success/error messages

#### FAQ Section
- **Expandable**: Click to reveal answers
- **Icons**: Plus/Minus indicators
- **Smooth Animation**: CSS transitions
- **Square Design**: No rounded corners

---

### 3. Navigation
- **View All Trips**: Routes to `/rider/history`
- **Topic Drill-down**: View articles within each topic
- **Back Navigation**: Return to main help screen
- **Sidebar Link**: Updated to `/rider/help`

---

## Design Standards

### Minimalism Guidelines
✅ **Square Corners**: All elements use `rounded-none`
✅ **Consistent Sizing**: Equal height for support channel cards
✅ **Clean Layout**: Proper spacing and box model
✅ **Professional UI**: Simple, clear, functional
✅ **Minimal Padding**: Consistent spacing throughout

### Color Scheme
- **Primary**: `#1A3A86` (Brand Blue)
- **Danger**: Red tones for safety alerts
- **Neutral**: Slate gray scale
- **Dark Mode**: Full support with `dark:` classes

---

## Data Flow

### 1. Help Content Retrieval
```
Frontend (help.tsx)
    ↓ GET /api/data/help
Backend (dataRoutes.ts)
    ↓ getHelpCenterData()
Backend (dataController.ts)
    ↓ helpStore.read()
Backend (help_center.json)
    ↓ Return data
Frontend (setData)
    ↓ Render UI
```

### 2. Safety Report Submission
```
User fills safety form
    ↓ Click "Submit Report"
Frontend (handleSafetyReportSubmit)
    ↓ POST /api/data/help/safety
Backend (submitSafetyReport)
    ↓ supportRequestsStore.write()
Backend (support_requests.json)
    ↓ Return { success, message }
Frontend (alert message)
    ↓ Close modal
```

---

## Testing Checklist

### Backend
- [x] GET /api/data/help returns proper JSON
- [x] POST /api/data/help/chat saves messages
- [x] POST /api/data/help/email saves requests
- [x] POST /api/data/help/safety saves reports with priority
- [x] CORS properly configured
- [x] Error handling implemented

### Frontend
- [x] Data fetches on page load
- [x] Loading state shows spinner
- [x] FAQs expand/collapse correctly
- [x] Chat modal opens and bot responds
- [x] Call modal shows WhatsApp and Phone options
- [x] Email modal submits to backend and opens mail client
- [x] Safety modal validates and submits to backend
- [x] All modals use square corners (rounded-none)
- [x] Navigation to /rider/history works
- [x] Dark mode support throughout
- [x] LocalStorage errors handled gracefully

---

## Future Enhancements

1. **Real-time Chat**: Integrate Socket.IO for live agent support
2. **Chat History**: Persist conversations in database
3. **Notifications**: Alert users when support responds
4. **File Uploads**: Allow attachment of screenshots/documents
5. **Search**: Full-text search across help articles
6. **Analytics**: Track common issues and improve content
7. **Multi-language**: Support for regional languages

---

## Troubleshooting

### Issue: "Access to storage is not allowed"
**Solution**: All localStorage calls are wrapped in try-catch blocks with window checks

### Issue: Data not loading
**Solution**: Check backend is running on port 4000, verify NEXT_PUBLIC_API_URL in .env

### Issue: POST requests fail
**Solution**: Verify CORS is enabled in backend, check request payload format

---

## File Structure
```
packages/
├── backend/
│   ├── data/
│   │   ├── help_center.json          # Static help content
│   │   └── support_requests.json     # User submissions
│   └── src/
│       ├── controllers/
│       │   └── dataController.ts     # Business logic
│       └── routes/
│           └── dataRoutes.ts         # API routes
│
└── frontend/
    └── src/
        ├── pages/
        │   └── rider/
        │       └── help.tsx          # Main Help Center page
        ├── services/
        │   └── api.ts                # API client
        └── components/
            └── rider/layout/
                └── RiderSidebar.tsx  # Navigation link
```

---

## Conclusion

The Help Center is now a fully functional, production-ready feature with:
- ✅ Complete backend API integration
- ✅ Dynamic data retrieval
- ✅ Form submissions with validation
- ✅ Strict minimalist design (square corners)
- ✅ Professional UX with error handling
- ✅ Dark mode support
- ✅ Responsive layout
- ✅ Accessibility features

All data flows correctly from backend JSON storage to frontend UI, with proper routing and state management throughout.
