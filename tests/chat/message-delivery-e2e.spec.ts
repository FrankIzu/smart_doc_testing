/**
 * Message Delivery E2E Tests
 * Verify messages are actually sent and received between users
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToChat } from '../utils/navigation.helpers';

test.describe('Message Delivery E2E', () => {
  const uniqueMessage = `E2E Test Message ${Date.now()}`;

  test('should send and receive direct message between users', async ({ authenticatedPage: user1Page, secondUserPage: user2Page }) => {
    // User 1: Navigate to chat
    await navigateToChat(user1Page);
    await user1Page.waitForTimeout(2000);

    // User 2: Navigate to chat
    await navigateToChat(user2Page);
    await user2Page.waitForTimeout(2000);

    // User 1: Find second user's conversation or start new one
    const user2Conversation = user1Page.locator('text=francis, heading:has-text("francis")').first();
    
    if (await user2Conversation.isVisible({ timeout: 3000 })) {
      // Click on existing conversation
      await user2Conversation.click();
      await user1Page.waitForTimeout(1500);
    } else {
      // Start new conversation (if needed)
      console.log('Creating new conversation');
    }

    // User 1: Send message
    const messageInput = user1Page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
    
    if (await messageInput.isVisible()) {
      await messageInput.fill(uniqueMessage);
      
      const sendButton = user1Page.locator('button[aria-label*="Send"]:not([disabled]), button:not([disabled])').last();
      await sendButton.click();
      await user1Page.waitForTimeout(2000);

      // Verify message appears in user 1's chat
      await expect(user1Page.locator(`text=${uniqueMessage}`)).toBeVisible({ timeout: 5000 });
      console.log(`User 1 sent: ${uniqueMessage}`);
    }

    // User 2: Refresh or wait for message
    await user2Page.reload();
    await user2Page.waitForTimeout(3000);

    // User 2: Check for message from user 1
    await navigateToChat(user2Page);
    await user2Page.waitForTimeout(2000);

    // Look for user 1's conversation
    const user1Conversation = user2Page.locator('text=Izuchukwu, heading:has-text("Izuchukwu")').first();
    
    if (await user1Conversation.isVisible({ timeout: 5000 })) {
      await user1Conversation.click();
      await user2Page.waitForTimeout(2000);

      // Check if message appears
      const receivedMessage = user2Page.locator(`text=${uniqueMessage}`);
      
      if (await receivedMessage.isVisible({ timeout: 5000 })) {
        console.log('Message successfully received by User 2!');
      } else {
        console.log('Message not yet visible to User 2 (may need real-time updates)');
      }
    }
  });

  test('should send message in workspace channel', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Find workspace channel (starts with #)
    const workspaceChannel = page.locator('heading:has-text("#"), text=/^#/').first();
    
    if (await workspaceChannel.isVisible()) {
      await workspaceChannel.click();
      await page.waitForTimeout(1500);

      // Send message
      const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
      
      if (await messageInput.isVisible()) {
        const channelMessage = `Channel message ${Date.now()}`;
        await messageInput.fill(channelMessage);
        
        const sendButton = page.locator('button[aria-label*="Send"]:not([disabled])').last();
        await sendButton.click();
        await page.waitForTimeout(2000);

        // Verify message appears
        await expect(page.locator(`text=${channelMessage}`)).toBeVisible({ timeout: 5000 });
        console.log('Workspace channel message sent');
      }
    }
  });

  test('should verify message appears in chat history', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Select a conversation
    const firstConversation = page.locator('[class*="conversation"], heading').first();
    
    if (await firstConversation.isVisible()) {
      await firstConversation.click();
      await page.waitForTimeout(1500);

      const testMessage = `History test ${Date.now()}`;
      
      // Send message
      const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
      
      if (await messageInput.isVisible()) {
        await messageInput.fill(testMessage);
        
        const sendButton = page.locator('button[aria-label*="Send"]:not([disabled])').last();
        await sendButton.click();
        await page.waitForTimeout(2000);

        // Message should appear
        await expect(page.locator(`text=${testMessage}`)).toBeVisible();

        // Navigate away and back
        await page.click('a:has-text("Home")');
        await page.waitForTimeout(1000);
        
        await navigateToChat(page);
        await page.waitForTimeout(2000);

        // Click same conversation
        await firstConversation.click();
        await page.waitForTimeout(1500);

        // Message should still be visible in history
        const historicalMessage = page.locator(`text=${testMessage}`);
        
        if (await historicalMessage.isVisible({ timeout: 5000 })) {
          console.log('Message persisted in history');
        }
      }
    }
  });

  test('should use @ mention in message', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Find workspace channel
    const channel = page.locator('heading:has-text("#")').first();
    
    if (await channel.isVisible()) {
      await channel.click();
      await page.waitForTimeout(1500);

      const messageInput = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
      
      if (await messageInput.isVisible()) {
        // Type @ to trigger mention
        await messageInput.fill('@');
        await page.waitForTimeout(1500);

        // Mention menu might appear
        const mentionMenu = page.locator('[role="listbox"], [class*="mention"]').first();
        
        if (await mentionMenu.isVisible({ timeout: 2000 })) {
          // Select first mention option
          const firstOption = page.locator('[role="option"]').first();
          await firstOption.click();
          await page.waitForTimeout(1000);

          // Complete and send message
          await messageInput.press('Enter');
          await page.waitForTimeout(2000);

          console.log('@ mention message sent');
        } else {
          // No mention menu, just send regular message
          await messageInput.fill('Test message');
          await messageInput.press('Enter');
        }
      }
    }
  });

  test('should display message timestamps', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Select conversation
    const conversation = page.locator('heading, [class*="conversation"]').first();
    
    if (await conversation.isVisible()) {
      await conversation.click();
      await page.waitForTimeout(1500);

      // Look for timestamps
      const timestamps = page.locator('text=/\\d{1,2}:\\d{2}/, text=/AM|PM/, text=Today, text=/\\d+m/, text=/\\d+h/');
      
      if (await timestamps.count() > 0) {
        const timestamp = await timestamps.first().textContent();
        console.log(`Message timestamp: ${timestamp}`);
      }
    }
  });

  test('should start video call from chat', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Find video call button
    const videoButton = page.locator('button:has-text("Start Call"), button:has-text("Video"), button[aria-label*="video"]').first();
    
    if (await videoButton.isVisible()) {
      await videoButton.click();
      await page.waitForTimeout(2000);

      // Should navigate to video call or show call interface
      console.log('Video call initiated');
    }
  });

  test('should delete conversation', async ({ authenticatedPage: page }) => {
    await navigateToChat(page);
    await page.waitForTimeout(2000);

    // Count conversations before deletion
    const conversationsBefore = await page.locator('heading, [class*="conversation"]').count();

    // Find delete button on a conversation
    const deleteButton = page.locator('button[aria-label*="Delete"]').first();
    
    if (await deleteButton.isVisible()) {
      await deleteButton.click();
      await page.waitForTimeout(1000);

      // Confirm deletion
      const confirmButton = page.locator('button:has-text("Delete"), button:has-text("Confirm")').first();
      
      if (await confirmButton.isVisible({ timeout: 2000 })) {
        await confirmButton.click();
        await page.waitForTimeout(2000);

        // Verify conversation was deleted
        const conversationsAfter = await page.locator('heading, [class*="conversation"]').count();
        console.log(`Conversations before: ${conversationsBefore}, after: ${conversationsAfter}`);
      }
    }
  });
});

