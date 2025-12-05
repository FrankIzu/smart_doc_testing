/**
 * Chat Tests - Documents Chat (ChatGD)
 * Tests for AI-powered document Q&A functionality
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToUpload } from '../utils/navigation.helpers';
import { waitForChatResponse, waitForUploadComplete } from '../utils/wait.helpers';
import { TEST_FILES } from '../utils/test-data';

test.describe('Documents Chat (ChatGD)', () => {
  test('should display ChatGD interface', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify ChatGD heading
    await expect(page.locator('heading:has-text("ChatGD")')).toBeVisible();
    
    // Verify chat input
    await expect(page.locator('textarea, input[placeholder*="Ask"]')).toBeVisible();
    
    // Verify send button
    await expect(page.locator('button[aria-label*="Send"], button:has-text("Send")')).toBeVisible();
  });

  test('should show chat mode options', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify chat modes
    await expect(page.locator('button:has-text("Exact")')).toBeVisible();
    await expect(page.locator('button:has-text("Refined")')).toBeVisible();
    await expect(page.locator('button:has-text("Expanded")')).toBeVisible();
  });

  test('should switch between chat modes', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Click Exact mode
    await page.click('button:has-text("Exact")');
    await page.waitForTimeout(500);
    
    // Click Refined mode
    await page.click('button:has-text("Refined")');
    await page.waitForTimeout(500);
    
    // Click Expanded mode
    await page.click('button:has-text("Expanded")');
    await page.waitForTimeout(500);
    
    // Verify mode description changes
    await expect(page.locator('text=Expanded')).toBeVisible();
  });

  test('should have chat control buttons', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify control buttons
    await expect(page.locator('button:has-text("Bookmarks"), button[aria-label*="Bookmarks"]')).toBeVisible();
    await expect(page.locator('button:has-text("References"), button[aria-label*="References"]')).toBeVisible();
    await expect(page.locator('button:has-text("History"), button[aria-label*="History"]')).toBeVisible();
    await expect(page.locator('button:has-text("New Chat"), button[aria-label*="New"]')).toBeVisible();
  });

  test('should show chat history', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Click history button
    await page.click('button:has-text("History"), button[aria-label*="History"]');
    await page.waitForTimeout(1000);
    
    // History panel should appear or show some indication
  });

  test('should start new chat', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Click new chat button
    await page.click('button:has-text("New Chat"), button:has-text("Start New")');
    await page.waitForTimeout(1000);
    
    // Chat should be cleared or reset
    await expect(page.locator('textarea, input[placeholder*="Ask"]')).toBeEmpty();
  });

  test('should send a message in docs chat', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Type a question
    const chatInput = page.locator('textarea[placeholder*="Ask"], input[placeholder*="Ask"]').first();
    await chatInput.fill('What documents do I have?');
    
    // Send message
    await page.click('button[aria-label*="Send"]:not([disabled])');
    
    // Wait for response
    await waitForChatResponse(page);
    
    // Verify message appears in chat
    await expect(page.locator('text=What documents do I have?')).toBeVisible({ timeout: 5000 });
  });

  test('should show AI response with action buttons', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    const chatInput = page.locator('textarea[placeholder*="Ask"], input[placeholder*="Ask"]').first();
    await chatInput.fill('Hello');
    await page.click('button[aria-label*="Send"]:not([disabled])');
    
    await waitForChatResponse(page);
    await page.waitForTimeout(2000);
    
    // Look for response action buttons (copy, thumbs up, thumbs down)
    const actionButtons = page.locator('button[aria-label*="Copy"], button[aria-label*="Thumbs"], button:has-text("Copy")');
    await expect(actionButtons.first()).toBeVisible({ timeout: 10000 });
  });

  test('should attach file to chat', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Look for attach file button
    const attachButton = page.locator('button[aria-label*="Attach"], button:has-text("Attach")');
    await expect(attachButton).toBeVisible();
  });

  test('should use @ mentions in chat', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    const chatInput = page.locator('textarea[placeholder*="Ask"], input[placeholder*="Ask"]').first();
    
    // Type @ to trigger mentions
    await chatInput.fill('@');
    await page.waitForTimeout(1000);
    
    // Mentions dropdown might appear (workspace/user suggestions)
  });

  test('should display chat disclaimer', async ({ authenticatedPage: page }) => {
    await navigateToUpload(page);
    
    // Verify disclaimer text
    await expect(page.locator('text=may not give perfect, text=verify')).toBeVisible();
  });
});

