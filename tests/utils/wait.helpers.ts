/**
 * Wait and Polling Helper Functions
 */

import { Page } from '@playwright/test';

/**
 * Wait for element to appear and disappear (useful for loading states)
 */
export async function waitForLoadingToComplete(page: Page, timeout = 30000) {
  try {
    // Wait for loading indicator to appear
    await page.waitForSelector('text=Loading', { state: 'visible', timeout: 2000 });
    // Wait for it to disappear
    await page.waitForSelector('text=Loading', { state: 'hidden', timeout });
  } catch {
    // If loading doesn't appear, that's fine - page might load instantly
  }
}

/**
 * Wait for file upload to complete
 */
export async function waitForUploadComplete(page: Page, timeout = 60000) {
  // Wait for any upload progress indicators to disappear
  try {
    await page.waitForSelector('[role="progressbar"], text=Uploading', { state: 'hidden', timeout });
  } catch {
    // Progress indicator might not appear for small files
  }
  
  // Give a small buffer for processing
  await page.waitForTimeout(1000);
}

/**
 * Wait for AI response in chat
 */
export async function waitForChatResponse(page: Page, timeout = 30000) {
  // Wait for loading/thinking indicator
  try {
    await page.waitForSelector('text=Thinking, text=Generating, [aria-label*="loading"]', { state: 'visible', timeout: 2000 });
    await page.waitForSelector('text=Thinking, text=Generating, [aria-label*="loading"]', { state: 'hidden', timeout });
  } catch {
    // Might respond immediately
  }
  
  // Wait for response to appear
  await page.waitForTimeout(1000);
}

/**
 * Retry an action until it succeeds or timeout
 */
export async function retryAction(
  action: () => Promise<void>,
  maxAttempts = 3,
  delayMs = 1000
): Promise<void> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await action();
      return;
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, delayMs));
    }
  }
}

