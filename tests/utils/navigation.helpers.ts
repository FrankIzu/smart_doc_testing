/**
 * Navigation Helper Functions
 */

import { Page } from '@playwright/test';

export async function navigateToFiles(page: Page) {
  await page.click('a[href="/files"], button:has-text("Files")');
  await page.waitForURL('**/files', { timeout: 10000 });
}

export async function navigateToCalendar(page: Page) {
  await page.click('a[href="/calendar"], button:has-text("Calendar")');
  await page.waitForURL('**/calendar', { timeout: 10000 });
}

export async function navigateToForms(page: Page) {
  await page.click('a[href="/forms"], button:has-text("Forms")');
  await page.waitForURL('**/forms', { timeout: 10000 });
}

export async function navigateToChat(page: Page) {
  await page.click('a[href="/chat"], button:has-text("Chat")');
  await page.waitForURL('**/chat', { timeout: 10000 });
}

export async function navigateToWorkspaces(page: Page) {
  await page.click('a[href="/workspaces"], button:has-text("Workspaces")');
  await page.waitForURL('**/workspaces', { timeout: 10000 });
}

export async function navigateToQuickLinks(page: Page) {
  await page.click('a[href="/quick-links"], button:has-text("Quick Links")');
  await page.waitForURL('**/quick-links', { timeout: 10000 });
}

export async function navigateToUpload(page: Page) {
  await page.click('a[href="/upload"], button:has-text("Home")');
  await page.waitForURL('**/upload', { timeout: 10000 });
}

export async function openQuickAppsMenu(page: Page) {
  await page.click('button:has-text("Quick Apps")');
  await page.waitForSelector('heading:has-text("Quick Apps")', { timeout: 5000 });
}

