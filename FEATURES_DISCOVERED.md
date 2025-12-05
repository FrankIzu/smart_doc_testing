# GrabDocs Application - Complete Feature Map

## Overview
Comprehensive listing of all features discovered during exploration of GrabDocs application.

---

## 1. AUTHENTICATION & USER MANAGEMENT

### Login/Authentication
- Username/email/phone login
- Password authentication
- Remember me functionality
- Password visibility toggle
- Forgot password
- Google OAuth integration
- User registration (signup)

### User Profile
- User profile display (name, email)
- User role indicator
- Settings access
- Feedback submission
- Sign out functionality

---

## 2. NAVIGATION & UI

### Main Navigation
- Home button
- Calendar button
- Quick Apps menu
- Notifications center
- User profile menu

### Quick Apps Menu
- Chat
- Files
- Forms
- Calendar
- Quick Reach (video meeting)
- Workspaces
- Analysis
- Quick Links

### Sidebar Navigation
- ChatGD
- Reach (video meetings)
- Files
- Calendar
- Links
- Forms
- Chat
- Workspace
- Receipt
- Collapse/expand sidebar

---

## 3. DOCUMENT MANAGEMENT (FILES)

### File Upload
- Local file upload (drag & drop or browse)
- Dropbox integration
- Google Drive integration
- Upload limits: 3 files per upload
- File type support: Documents, Receipts, Spreadsheets, Presentations, Forms, Pictures

### File Operations
- Open file
- Download file
- Send/Share file
- Rename file
- Delete file
- Local/Global workspace assignment
- File categorization (for receipts)
- Receipt correction feature

### File Management Features
- Search files (by name, type, category)
- View bookmarks
- Pagination (10/20/50/100 per page)
- Select all files
- Bulk operations
- File metadata display (type, date, category)
- Refresh file list

### File Types Detected
- Documents (.docx, .pdf)
- Receipts (.png, .txt with OCR)
- Spreadsheets (.xlsx)
- Presentations (.pptx)
- Forms (images/PDFs)
- Pictures

---

## 4. CHATGD (AI DOCUMENT CHAT)

### Chat Features
- Document Q&A interface
- Conversation history
- Multiple chat modes:
  - Exact: Precise document search
  - Refined: Balanced search
  - Expanded: Documents + external sources
- File attachment in chat
- Bookmark conversations
- View references
- View history
- Start new chat
- @ mentions (users/workspaces/bookmarks)

### Chat Actions
- Copy response
- Thumbs up/down feedback
- Message threading
- Timestamp display

---

## 5. CALENDAR

### Calendar Views
- Month view
- Week view
- Day view
- Agenda view

### Calendar Features
- Event creation (New Event button)
- Google Calendar integration
- Event statistics:
  - Total events
  - Upcoming events
  - Today's events
  - Past events
- Event details display
- Event navigation (Today, Back, Next)
- Date range: Past 30 days to Next 90 days

### Event Information
- Event title
- Event location
- Event time
- Event description

---

## 6. FORMS

### Form Templates
- Blank Form
- RSVP Form
- Registration Form
- Custom Order Form
- Feedback Form
- Product Order Form
- Survey Form

### Form Features
- Create new forms from templates
- View recent forms
- Response tracking
- Form metadata (creation date, response count)
- Form options menu
- Form deletion

---

## 7. WORKSPACES

### Workspace Types
- Personal Workspaces
- Team Workspaces

### Workspace Features
- Create workspace
- Workspace roles (owner, member)
- Member management
- Invite members
- View invitations
- Workspace protection status

### Workspace Actions
- Start meeting
- Start chat
- View members
- Access shared files
- Delete workspace (for owners)

### Workspace Information
- Member count
- Creation date
- Workspace description

---

## 8. CHAT/MESSAGING

### Chat Types
- Direct messages (user-to-user)
- Workspace channels (#workspace-name)
- Meeting export chats
- Group chats

### Chat Features
- @ mentions for users/workspaces
- Message history
- Unread message indicators
- Video call integration
- Delete conversations
- Message timestamps
- Participant count display

---

## 9. QUICK LINKS

### Upload Links
- Create upload links
- Link management
- Link status:
  - Active
  - Inactive
  - Expired
- Usage tracking
- Expiration dates
- File type restrictions
- File size limits (e.g., Max: 3MB)
- Document type filtering

### Uploaded Files
- View files uploaded via links
- Track which link was used

---

## 10. VIDEO MEETINGS (REACH/QUICK REACH)

### Meeting Features
- Start instant meetings
- Start scheduled meetings
- Join meetings from chat
- Meeting exports (saved meeting chats)

---

## 11. RECEIPTS (SPECIAL FEATURE)

### Receipt Processing
- OCR/AI extraction
- Category assignment:
  - Employee Benefit
  - Education and Training
  - Cars and Truck
  - (and more)
- Receipt correction feature
- Receipt metadata extraction

---

## 12. NOTIFICATIONS

### Notification Center
- Real-time notifications
- Notification badge/counter

---

## 13. PLAN/SUBSCRIPTION

### Plan Display
- Current plan indicator (e.g., "Free Plan")
- Plan upgrade prompts (implied)

---

## 14. ANALYSIS

### Analysis Tools
- Data analysis features (not fully explored)

---

## 15. GLOBAL FEATURES

### Workspace-wide Features
- Global vs Local file scope
- Cross-workspace file sharing
- Workspace selection for files

### Search & Discovery
- Universal search capability
- @ mention autocomplete
- Bookmark system

### User Experience
- Responsive sidebar
- Loading states
- Error handling
- Toast notifications
- "Ask" floating chat button

---

## TECHNICAL NOTES

### API Endpoints (Detected)
- Frontend: http://localhost:3000
- Backend: http://localhost:5000 (assumed)

### Routes Discovered
- `/login`
- `/signup`
- `/forgot-password`
- `/upload` (home)
- `/calendar`
- `/files`
- `/forms`
- `/chat`
- `/workspaces`
- `/quick-links`
- `/video-meeting`
- `/analysis`
- `/settings`
- `/feedback`

### Authentication
- Session-based authentication
- Remember me functionality
- Google OAuth2

---

## PRIORITY FEATURES FOR TESTING

### High Priority (Core Functionality)
1. Authentication (Login/Logout)
2. File Upload & Management
3. ChatGD (AI Document Q&A)
4. Calendar Events
5. Workspaces

### Medium Priority (Collaboration)
1. Chat/Messaging
2. Forms Creation & Responses
3. Quick Links
4. Video Meetings

### Lower Priority (Supporting Features)
1. Notifications
2. Analysis
3. Settings
4. Feedback

---

## NEXT STEPS

1. Review and confirm features to test
2. Identify any missing critical features
3. Prioritize test coverage
4. Build comprehensive test suite

