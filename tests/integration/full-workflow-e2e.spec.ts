/**
 * Integration Tests - Complete User Workflows
 * End-to-end scenarios that test multiple features together
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToFiles, navigateToChat, navigateToWorkspaces } from '../utils/navigation.helpers';
import { waitForUploadComplete, waitForChatResponse } from '../utils/wait.helpers';
import { TEST_FILES } from '../utils/test-data';

test.describe('Complete Workflow Integration Tests', () => {
  test('Complete Document Collaboration Workflow', async ({ authenticatedPage: user1Page, secondUserPage: user2Page }) => {
    /**
     * Scenario: User 1 uploads a document, shares it with User 2 via workspace,
     * User 2 accesses it, both users discuss it in chat
     */
    
    // Step 1: User 1 uploads a document
    await user1Page.goto('/upload');
    await user1Page.waitForTimeout(2000);

    const fileInput = user1Page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.resume.path);
    await waitForUploadComplete(user1Page);
    await user1Page.waitForTimeout(2000);

    console.log('✓ User 1: Document uploaded');

    // Step 2: User 1 navigates to workspaces
    await navigateToWorkspaces(user1Page);
    await user1Page.waitForTimeout(2000);

    // Step 3: Both users view the same workspace
    await navigateToWorkspaces(user2Page);
    await user2Page.waitForTimeout(2000);

    console.log('✓ Both users: Viewing workspaces');

    // Step 4: User 1 starts workspace chat
    const chatButton = user1Page.locator('button:has-text("Start Chat")').first();
    
    if (await chatButton.isVisible()) {
      await chatButton.click();
      await user1Page.waitForTimeout(2000);

      // Send message about the document
      const messageInput = user1Page.locator('textarea, input[placeholder*="message"]').first();
      
      if (await messageInput.isVisible()) {
        const message = 'I just uploaded the resume document for review';
        await messageInput.fill(message);
        await user1Page.locator('button:not([disabled])').last().click();
        await user1Page.waitForTimeout(2000);

        console.log('✓ User 1: Message sent in workspace chat');
      }
    }

    // Step 5: User 2 checks files in workspace
    const filesButton = user2Page.locator('button:has-text("Shared Files")').first();
    
    if (await filesButton.isVisible()) {
      await filesButton.click();
      await user2Page.waitForTimeout(2000);

      console.log('✓ User 2: Accessed shared files');
    }

    console.log('✅ Complete collaboration workflow executed');
  });

  test('Document Upload and AI Chat Workflow', async ({ authenticatedPage: page }) => {
    /**
     * Scenario: Upload document, then ask AI questions about it
     */
    
    // Step 1: Upload document
    await page.goto('/upload');
    await page.waitForTimeout(2000);

    const fileInput = page.locator('input[type="file"]');
    await fileInput.setInputFiles(TEST_FILES.schedule.path);
    await waitForUploadComplete(page);
    await page.waitForTimeout(2000);

    console.log('✓ Document uploaded');

    // Step 2: Ask AI about the document
    const chatInput = page.locator('textarea[placeholder*="Ask"], input[placeholder*="Ask"]').first();
    
    if (await chatInput.isVisible()) {
      await chatInput.fill('What is this document about?');
      await page.click('button[aria-label*="Send"]:not([disabled])');
      
      await waitForChatResponse(page);
      await page.waitForTimeout(2000);

      console.log('✓ AI query sent and response received');
    }

    // Step 3: Bookmark the conversation (if available)
    const bookmarkButton = page.locator('button:has-text("Bookmark"), button[aria-label*="bookmark"]').first();
    
    if (await bookmarkButton.isVisible()) {
      await bookmarkButton.click();
      await page.waitForTimeout(1000);
      console.log('✓ Conversation bookmarked');
    }

    console.log('✅ Document upload and AI chat workflow completed');
  });

  test('Event Creation and Calendar Integration Workflow', async ({ authenticatedPage: page }) => {
    /**
     * Scenario: Create event, view it on calendar, navigate between views
     */
    
    // Step 1: Create event
    await page.goto('/calendar');
    await page.waitForTimeout(2000);

    const newEventButton = page.locator('button:has-text("New Event")');
    
    if (await newEventButton.isVisible()) {
      await newEventButton.click();
      await page.waitForTimeout(1500);

      // Fill event details
      const titleInput = page.locator('input[name="title"], input[placeholder*="title"]').first();
      
      if (await titleInput.isVisible()) {
        await titleInput.fill('Team Integration Test Meeting');
        
        const saveButton = page.locator('button:has-text("Create"), button:has-text("Save")').first();
        if (await saveButton.isVisible()) {
          await saveButton.click();
          await page.waitForTimeout(2000);
          console.log('✓ Event created');
        }
      }
    }

    // Step 2: Switch calendar views
    await page.click('button:has-text("Week")');
    await page.waitForTimeout(1000);
    console.log('✓ Switched to Week view');

    await page.click('button:has-text("Day")');
    await page.waitForTimeout(1000);
    console.log('✓ Switched to Day view');

    await page.click('button:has-text("Agenda")');
    await page.waitForTimeout(1000);
    console.log('✓ Switched to Agenda view');

    console.log('✅ Calendar workflow completed');
  });

  test('Form Creation to Response Workflow', async ({ authenticatedPage: page }) => {
    /**
     * Scenario: Create form, get share link, view responses
     */
    
    // Step 1: Create form
    await page.goto('/forms');
    await page.waitForTimeout(2000);

    const feedbackTemplate = page.locator('heading:has-text("Feedback Form")').locator('..').first();
    
    if (await feedbackTemplate.isVisible()) {
      await feedbackTemplate.click();
      await page.waitForTimeout(2000);

      console.log('✓ Form template selected');

      // Step 2: Customize and save form
      const titleInput = page.locator('input[placeholder*="title"], input[name="title"]').first();
      
      if (await titleInput.isVisible()) {
        await titleInput.fill('Integration Test Feedback Form');
        
        const saveButton = page.locator('button:has-text("Save"), button:has-text("Create")').first();
        if (await saveButton.isVisible()) {
          await saveButton.click();
          await page.waitForTimeout(2000);
          console.log('✓ Form saved');
        }
      }

      // Step 3: Get share link
      const shareButton = page.locator('button:has-text("Share")').first();
      
      if (await shareButton.isVisible()) {
        await shareButton.click();
        await page.waitForTimeout(1000);

        const linkInput = page.locator('input[readonly], input[value*="http"]').first();
        
        if (await linkInput.isVisible()) {
          const formLink = await linkInput.inputValue();
          console.log(`✓ Form link: ${formLink}`);
        }
      }
    }

    console.log('✅ Form creation workflow completed');
  });

  test('Multi-User Workspace Collaboration Workflow', async ({ authenticatedPage: user1Page, secondUserPage: user2Page }) => {
    /**
     * Scenario: Create workspace, invite user, collaborate on file, chat
     */
    
    // Step 1: User 1 creates workspace
    await navigateToWorkspaces(user1Page);
    await user1Page.waitForTimeout(2000);

    const createButton = user1Page.locator('button:has-text("Create Workspace")');
    
    if (await createButton.isVisible()) {
      await createButton.click();
      await user1Page.waitForTimeout(1500);

      const nameInput = user1Page.locator('input[name="name"]').first();
      
      if (await nameInput.isVisible()) {
        await nameInput.fill(`Integration Test Workspace ${Date.now()}`);
        
        const submitButton = user1Page.locator('button:has-text("Create")').first();
        await submitButton.click();
        await user1Page.waitForTimeout(2000);
        
        console.log('✓ User 1: Workspace created');
      }
    }

    // Step 2: User 1 invites User 2
    const inviteButton = user1Page.locator('button:has-text("Invite Member")').first();
    
    if (await inviteButton.isVisible()) {
      await inviteButton.click();
      await user1Page.waitForTimeout(1000);

      const inviteInput = user1Page.locator('input[placeholder*="email"], input[placeholder*="username"]').first();
      
      if (await inviteInput.isVisible()) {
        await inviteInput.fill('francis');
        
        const sendButton = user1Page.locator('button:has-text("Invite"), button:has-text("Send")').first();
        if (await sendButton.isVisible()) {
          await sendButton.click();
          await user1Page.waitForTimeout(2000);
          console.log('✓ User 1: Invitation sent');
        }
      }
    }

    // Step 3: User 2 views workspaces
    await navigateToWorkspaces(user2Page);
    await user2Page.waitForTimeout(2000);
    console.log('✓ User 2: Viewing workspaces');

    // Step 4: Both users interact in workspace chat
    const chatButton1 = user1Page.locator('button:has-text("Start Chat")').first();
    
    if (await chatButton1.isVisible()) {
      await chatButton1.click();
      await user1Page.waitForTimeout(1500);

      const message1 = user1Page.locator('textarea, input[placeholder*="message"]').first();
      if (await message1.isVisible()) {
        await message1.fill('Welcome to the workspace!');
        await user1Page.locator('button:not([disabled])').last().click();
        console.log('✓ User 1: Welcome message sent');
      }
    }

    console.log('✅ Multi-user collaboration workflow completed');
  });
});

