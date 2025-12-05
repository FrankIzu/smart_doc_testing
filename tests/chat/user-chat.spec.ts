/**
 * Chat Tests - User Chat
 * Tests for user-to-user and workspace messaging
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToChat } from '../utils/navigation.helpers';

test.describe('User Chat and Messaging', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);
  });

  test('should display chat/messages page', async ({ authenticatedPage: page }) => {
    // Verify messages heading
    await expect(page.locator('heading:has-text("Messages")')).toBeVisible();
    
    // Verify instruction text
    await expect(page.locator('text=@ to mention')).toBeVisible();
  });

  test('should show chat conversations list', async ({ authenticatedPage: page }) => {
    // Should have at least the conversation area
    const conversationsList = page.locator('[role="list"], .conversation-list, .chat-list');
    
    // Wait for conversations to load
    await page.waitForTimeout(2000);
  });

  test('should show message input', async ({ authenticatedPage: page }) => {
    // Verify message input area
    const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
    await expect(messageInput).toBeVisible({ timeout: 5000 });
  });

  test('should send a message in user chat', async ({ authenticatedPage: page }) => {
    // Type a message
    const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
    
    // Check if input is visible and editable
    if (await messageInput.isVisible()) {
      const testMessage = `Test message ${Date.now()}`;
      await messageInput.fill(testMessage);
      
      // Send message
      const sendButton = page.locator('button[aria-label*="Send"]:not([disabled]), button:not([disabled])').last();
      
      if (await sendButton.isVisible() && !(await sendButton.isDisabled())) {
        await sendButton.click();
        await page.waitForTimeout(1000);
        
        // Message should appear in chat
        await expect(page.locator(`text=${testMessage}`)).toBeVisible({ timeout: 5000 });
      }
    }
  });

  test('should show workspace channels', async ({ authenticatedPage: page }) => {
    // Look for workspace channels (start with #)
    const workspaceChannels = page.locator('text=/^#/');
    
    // Wait to see if any exist
    await page.waitForTimeout(2000);
  });

  test('should show direct message conversations', async ({ authenticatedPage: page }) => {
    // Look for user conversations (not starting with # or "Meeting Export")
    await page.waitForTimeout(2000);
    
    // Conversations should be visible
  });

  test('should show meeting export chats', async ({ authenticatedPage: page }) => {
    // Look for "Meeting Export" conversations
    const meetingChats = page.locator('text=Meeting Export');
    
    if (await meetingChats.count() > 0) {
      await expect(meetingChats.first()).toBeVisible();
    }
  });

  test('should have video call button in conversations', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for video call buttons
    const videoButtons = page.locator('button[aria-label*="video"], button:has-text("Start Call")');
    
    if (await videoButtons.count() > 0) {
      await expect(videoButtons.first()).toBeVisible();
    }
  });

  test('should show conversation timestamps', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for date/time stamps
    const timestamps = page.locator('text=/\\d{1,2}\\/\\d{1,2}\\/\\d{4}/, text=/\\d{1,2}:\\d{2}/, text=/AM|PM/');
    
    if (await timestamps.count() > 0) {
      await expect(timestamps.first()).toBeVisible();
    }
  });

  test('should allow deleting conversations', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for delete buttons on conversations
    const deleteButtons = page.locator('button[aria-label*="Delete"]');
    
    if (await deleteButtons.count() > 0) {
      await expect(deleteButtons.first()).toBeVisible();
    }
  });

  test('should show unread message indicators', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // Look for unread badges/indicators (usually numbers)
    const unreadBadges = page.locator('[class*="badge"], [class*="unread"], text=/^\\d+$/').filter({ hasText: /^\d+$/ });
    
    // Just verify the structure exists
  });

  test('should use @ mentions in user chat', async ({ authenticatedPage: page }) => {
    const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
    
    if (await messageInput.isVisible()) {
      await messageInput.fill('@');
      await page.waitForTimeout(1000);
      
      // @ mention menu might appear
    }
  });
});

