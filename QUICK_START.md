# 🚀 Quick Start Guide - GrabDocs Test Suite

## ⚡ Get Started in 3 Minutes

### 1️⃣ Install (30 seconds)
```bash
npm install
npm run install:browsers
```

### 2️⃣ Run Tests (choose one)

**Run Everything:**
```bash
npm test
```

**Run Specific Feature:**
```bash
npm run test:auth          # Login/logout tests
npm run test:files         # File upload/management
npm run test:chat          # Chat (docs + user)
npm run test:calendar      # Calendar tests
npm run test:forms         # Forms tests
npm run test:workspaces    # Workspace tests
npm run test:links         # Quick links tests
```

**Run in Browser (See what's happening):**
```bash
npm run test:headed
```

**Interactive Mode (Best for debugging):**
```bash
npm run test:ui
```

### 3️⃣ View Results
```bash
npm run report
```

---

## 📋 What Gets Tested

### **Phase 1: UI Tests (102 tests)**
✅ **Authentication** - Login, logout, user profile  
✅ **File Management** - Upload, search, operations UI  
✅ **Docs Chat (ChatGD)** - AI document Q&A interface, 3 modes  
✅ **User Chat** - Messages, channels, conversations  
✅ **Calendar** - Views, navigation, statistics  
✅ **Forms** - Templates display, recent forms  
✅ **Workspaces** - Display, actions, members  
✅ **Quick Links** - Links table, status display  

### **Phase 2: E2E Tests (69 tests)** 🆕
✅ **Calendar E2E** - Complete event creation & management  
✅ **Forms E2E** - Full form creation, sharing, deletion  
✅ **Workspace E2E** - Create, invite, collaborate, delete  
✅ **File Operations E2E** - Upload→Download→Rename→Delete verified  
✅ **Quick Links E2E** - Create links, manage, track usage  
✅ **Message Delivery E2E** - Send & receive between users verified  
✅ **Settings E2E** - Navigate settings, submit feedback  

### **Phase 3: Advanced Tests (9 tests)** 🆕
✅ **Receipt Processing** - OCR, categorization, correction  
✅ **Integration Workflows** - 5 complete user journeys  
✅ **Multi-User Collaboration** - Real collaboration scenarios  

**Total: 180+ automated tests across 3 phases**

---

## 🎯 Common Commands

```bash
# Run all phases
npm test                    # All 180+ tests

# Run by phase
npm run test:phase2         # All E2E tests
npm run test:phase3         # Integration tests

# Run specific features (includes E2E)
npm run test:calendar       # Calendar UI + E2E
npm run test:forms          # Forms UI + E2E
npm run test:workspaces     # Workspaces UI + E2E

# Run new features
npm run test:receipts       # Receipt processing
npm run test:settings       # Settings & profile
npm run test:integration    # Complete workflows
npm run test:e2e            # All E2E tests only

# Run by user type
npm run test:single-user    # Single user tests
npm run test:multi-user     # Multi-user collaboration

# Debug
npm test -- --grep "should login"
npm run test:chrome         # Chrome only
npm run test:stage          # Staging environment
```

---

## 🐛 Troubleshooting

**Tests failing?**

1. **Check servers are running:**
   - Frontend: http://localhost:3000 ✅
   - Backend: http://localhost:5000 ✅

2. **Run in headed mode to see what's happening:**
   ```bash
   npm run test:headed
   ```

3. **Run one test at a time:**
   ```bash
   npm run test:auth
   ```

4. **Check the HTML report:**
   ```bash
   npm run report
   ```

**Still stuck?**
- Check `playwright-report/index.html` for screenshots
- Look at `test-results/` for detailed logs
- Run with `--debug` flag to step through tests

---

## 📁 Key Files

- `tests/` - All test files organized by feature
- `test_files/` - Sample documents for testing
- `env.config.ts` - Switch between local/test/stage/prod
- `playwright.config.ts` - Test configuration
- `README.md` - Full documentation
- `TEST_SUMMARY.md` - Detailed test breakdown

---

## 🔧 Test Users

**Primary User:**
- Username: `Izuchukwu`
- Password: `pass@word`

**Secondary User (for multi-user tests):**
- Username: `francis`
- Password: `password123`

---

## 💡 Pro Tips

1. **Run tests in UI mode first** to understand what they do:
   ```bash
   npm run test:ui
   ```

2. **Use `--headed` mode to debug failures:**
   ```bash
   npm run test:headed
   ```

3. **Run specific test files:**
   ```bash
   npx playwright test tests/auth/login.spec.ts
   ```

4. **Run tests matching a pattern:**
   ```bash
   npm test -- --grep "upload"
   ```

5. **Update snapshots (if needed):**
   ```bash
   npm test -- --update-snapshots
   ```

---

## 📊 Test Execution Time

- **Full Suite:** ~5-10 minutes (parallel execution)
- **Single Feature:** ~30-120 seconds
- **Individual Test:** ~5-30 seconds

*Times vary based on system performance*

---

## ✅ Verification Checklist

Before running tests, ensure:

- [ ] GrabDocs frontend is running on `localhost:3000`
- [ ] GrabDocs backend is running on `localhost:5000`
- [ ] Node.js v18+ is installed
- [ ] You've run `npm install`
- [ ] You've run `npm run install:browsers`
- [ ] Test user credentials are correct in `env.config.ts`

---

## 🎉 Success!

If you see this after running tests:

```
✓ All tests passed
```

**Congratulations!** Your GrabDocs application is working correctly! 🎊

---

## 📖 Next Steps

1. **Read `README.md`** for detailed documentation
2. **Check `TEST_SUMMARY.md`** for complete test breakdown
3. **Explore `tests/`** directory to understand test structure
4. **Add more tests** as you add new features
5. **Integrate with CI/CD** for automated testing

---

**Need Help?**
- Check the HTML report: `npm run report`
- Review test logs in `test-results/`
- Read full documentation in `README.md`
- See E2E test details in `E2E_TEST_SUMMARY.md`

---

**Happy Testing! 🚀**

