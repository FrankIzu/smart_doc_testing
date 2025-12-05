# GrabDocs Automated Testing Suite

Comprehensive end-to-end testing suite for GrabDocs application using Playwright.

## 📋 Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- GrabDocs application running on localhost:3000 and localhost:5000

## 🚀 Quick Start

1. **Install dependencies:**
```bash
npm install
```

2. **Install Playwright browsers:**
```bash
npm run install:browsers
```

3. **Run all tests:**
```bash
npm test
```

## 🧪 Running Tests

### Run All Tests
```bash
npm test                    # All tests (headless)
npm run test:headed         # All tests (see browser)
npm run test:ui             # Interactive UI mode
```

### Run Tests by Feature
```bash
npm run test:auth           # Authentication tests only
npm run test:files          # File upload/management tests
npm run test:chat           # Chat tests (docs chat + user chat)
npm run test:calendar       # Calendar tests
npm run test:forms          # Forms tests
npm run test:workspaces     # Workspace tests
npm run test:links          # Quick Links tests
```

### Run Combined Tests
```bash
npm run test:core           # Core features (auth + files + chat)
npm run test:single-user    # All single-user tests
npm run test:multi-user     # Multi-user collaboration tests only
```

### Run Tests in Different Environments
```bash
npm run test:local          # localhost:3000 (default)
npm run test:test           # Test environment
npm run test:stage          # Staging environment
npm run test:prod           # Production environment
```

### Run Tests in Specific Browser
```bash
npm run test:chrome         # Chromium only
npm run test:firefox        # Firefox only
npm run test:webkit         # WebKit (Safari) only
```

### Debug Tests
```bash
npm run test:debug          # Step through tests
npm test -- --grep "login"  # Run specific test by name
```

## 📊 View Test Reports

After running tests, view the detailed HTML report:
```bash
npm run report
```

Reports include:
- Screenshots of failures
- Video recordings (on failures)
- Execution traces
- Detailed error messages

## 📁 Project Structure

```
automated_testing/
├── tests/
│   ├── auth/                      # Authentication & logout tests
│   │   ├── login.spec.ts
│   │   └── logout.spec.ts
│   ├── files/                     # File management tests
│   │   ├── upload.spec.ts
│   │   ├── file-operations.spec.ts
│   │   └── file-search.spec.ts
│   ├── chat/                      # Chat tests (docs + user)
│   │   ├── docs-chat.spec.ts      # ChatGD (AI document Q&A)
│   │   ├── user-chat.spec.ts      # User/workspace messaging
│   │   └── chat-history.spec.ts   # History persistence
│   ├── calendar/                  # Calendar tests
│   │   └── calendar.spec.ts
│   ├── forms/                     # Forms tests
│   │   └── forms.spec.ts
│   ├── workspaces/                # Workspace tests
│   │   ├── workspace-management.spec.ts
│   │   └── multi-user-workspace.spec.ts
│   ├── quick-links/               # Upload links tests
│   │   └── quick-links.spec.ts
│   ├── utils/                     # Helper functions
│   │   ├── auth.helpers.ts
│   │   ├── navigation.helpers.ts
│   │   ├── wait.helpers.ts
│   │   └── test-data.ts
│   └── fixtures/                  # Test fixtures
│       └── base.fixture.ts
├── test_files/                    # Test documents
│   ├── MJ College Resume.pdf
│   ├── FALL 2025_Schedule.xlsx
│   └── Francis - Weekly Report- June  16-20.pptx
├── env.config.ts                  # Environment configuration
├── playwright.config.ts           # Playwright configuration
├── package.json                   # Dependencies & scripts
└── README.md                      # This file
```

## 🎯 Test Coverage

### ✅ Features Tested

#### Authentication (8 tests)
- Login with valid credentials
- Password visibility toggle
- Remember me functionality
- Forgot password link
- Sign up link
- User profile menu
- Logout functionality

#### File Management (13 tests)
- Upload PDF, spreadsheet, presentation files
- File operations (open, download, rename, delete)
- Search and filter files
- Pagination
- Cloud storage integration UI
- File metadata display

#### Chat (20 tests)
- **Docs Chat (ChatGD):**
  - AI document Q&A
  - Chat modes (Exact, Refined, Expanded)
  - Bookmarks, references, history
  - File attachment
  - @ mentions
- **User Chat:**
  - Direct messaging
  - Workspace channels
  - Video call integration
  - Message history
  - Conversation management
- **History:**
  - Message persistence
  - History across sessions
  - Timestamp display

#### Calendar (17 tests)
- Calendar views (Month, Week, Day, Agenda)
- Navigation controls
- Event creation
- Google Calendar integration
- Event statistics
- Event display

#### Forms (12 tests)
- Form templates (7 types)
- Form creation
- Recent forms list
- Response tracking
- Form metadata

#### Workspaces (18 tests)
- Personal and team workspaces
- Workspace creation
- Member management
- Workspace actions (meetings, chat, files)
- Role management
- **Multi-user collaboration:**
  - Shared workspace visibility
  - Cross-user messaging
  - Member lists

#### Quick Links (14 tests)
- Link creation
- Link status management
- Usage tracking
- Expiration dates
- Upload restrictions
- Uploaded files view

**Total: 102+ automated tests**

## ⚙️ Configuration

### Environment Configuration (`env.config.ts`)

Switch between environments by modifying the `TEST_ENV` variable:

```typescript
const environments = {
  local: {
    baseURL: 'http://localhost:3000',
    apiURL: 'http://localhost:5000',
  },
  test: {
    baseURL: 'https://test.grabdocs.com',
    apiURL: 'https://test-api.grabdocs.com',
  },
  // ... more environments
};
```

### Test Users

- **Primary User:** Izuchukwu (configured in env.config.ts)
- **Secondary User:** francis (for multi-user tests)

Update credentials in `env.config.ts` or use environment variables for security.

### Playwright Configuration (`playwright.config.ts`)

Customize:
- Timeout values
- Retry logic
- Browser selection
- Parallelization
- Video/screenshot settings

## 🔐 Security Best Practices

For production testing:

1. **Create `.env` file:**
```bash
TEST_USER_PRIMARY=your_username
TEST_PASS_PRIMARY=your_password
TEST_USER_SECONDARY=francis
TEST_PASS_SECONDARY=password123
```

2. **Update `env.config.ts`:**
```typescript
export const credentials = {
  username: process.env.TEST_USER_PRIMARY || 'Izuchukwu',
  password: process.env.TEST_PASS_PRIMARY || 'pass@word',
};
```

3. **Add `.env` to `.gitignore`** (already included)

## 📝 Writing New Tests

### Using Base Fixture (Automatic Login)

```typescript
import { test, expect } from '../fixtures/base.fixture';

test('my test', async ({ authenticatedPage: page }) => {
  // User is already logged in
  await page.click('button:has-text("Files")');
  // ... your test
});
```

### Using Second User

```typescript
import { test, expect } from '../fixtures/base.fixture';

test('multi-user test', async ({ authenticatedPage: user1, secondUserPage: user2 }) => {
  // Both users are logged in
  // Test collaboration features
});
```

### Manual Login

```typescript
import { test, expect } from '@playwright/test';
import { login } from '../utils/auth.helpers';

test('my test', async ({ page }) => {
  await login(page);
  // ... your test
});
```

## 🐛 Troubleshooting

### Tests Failing?

1. **Ensure servers are running:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000

2. **Clear browser cache:**
```bash
npx playwright install --force
```

3. **Run in headed mode to debug:**
```bash
npm run test:headed
```

4. **Check test output:**
```bash
npm test -- --reporter=list
```

### Common Issues

- **Timeout errors:** Increase timeout in `playwright.config.ts`
- **Flaky tests:** Add appropriate waits in `utils/wait.helpers.ts`
- **Element not found:** Check selectors against current UI

## 🚀 CI/CD Integration

Example GitHub Actions workflow:

```yaml
name: E2E Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-results
          path: playwright-report/
```

## 📈 Continuous Improvement

### Adding More Tests

1. Identify missing scenarios
2. Create test file in appropriate directory
3. Use existing helpers and fixtures
4. Follow naming conventions
5. Update this README

### Test Maintenance

- Review and update selectors regularly
- Keep test data in `utils/test-data.ts`
- Refactor common patterns into helpers
- Monitor test execution time

## 🤝 Contributing

When adding new tests:
1. Place in appropriate feature directory
2. Use descriptive test names
3. Leverage existing helpers
4. Add comments for complex logic
5. Ensure tests are independent
6. Update documentation

## 📞 Support

For issues or questions:
1. Check test reports for detailed error messages
2. Review test logs
3. Run tests in debug mode
4. Check browser console for errors

---

**Happy Testing! 🎉**

