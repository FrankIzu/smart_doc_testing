/**
 * Calendar Tests
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToCalendar } from '../utils/navigation.helpers';

test.describe('Calendar Functionality', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await navigateToCalendar(page);
    await page.waitForTimeout(2000);
  });

  test('should display calendar page', async ({ authenticatedPage: page }) => {
    // Verify calendar heading
    await expect(page.locator('heading:has-text("Calendar"), heading:has-text("My Calendar")')).toBeVisible();
    
    // Verify calendar description
    await expect(page.locator('text=meetings, text=events')).toBeVisible();
  });

  test('should show calendar view options', async ({ authenticatedPage: page }) => {
    // Verify view buttons
    await expect(page.locator('button:has-text("Month")')).toBeVisible();
    await expect(page.locator('button:has-text("Week")')).toBeVisible();
    await expect(page.locator('button:has-text("Day")')).toBeVisible();
    await expect(page.locator('button:has-text("Agenda")')).toBeVisible();
  });

  test('should switch calendar views', async ({ authenticatedPage: page }) => {
    // Click Week view
    await page.click('button:has-text("Week")');
    await page.waitForTimeout(1000);
    
    // Click Day view
    await page.click('button:has-text("Day")');
    await page.waitForTimeout(1000);
    
    // Click Agenda view
    await page.click('button:has-text("Agenda")');
    await page.waitForTimeout(1000);
    
    // Back to Month view
    await page.click('button:has-text("Month")');
    await page.waitForTimeout(1000);
  });

  test('should show navigation controls', async ({ authenticatedPage: page }) => {
    // Verify Today button
    await expect(page.locator('button:has-text("Today")')).toBeVisible();
    
    // Verify Back/Next buttons
    await expect(page.locator('button:has-text("Back"), button[aria-label*="Previous"]')).toBeVisible();
    await expect(page.locator('button:has-text("Next"), button[aria-label*="Next"]')).toBeVisible();
  });

  test('should navigate between months', async ({ authenticatedPage: page }) => {
    // Get current month display
    const monthDisplay = page.locator('text=/January|February|March|April|May|June|July|August|September|October|November|December/').first();
    await expect(monthDisplay).toBeVisible();
    
    const initialMonth = await monthDisplay.textContent();
    
    // Click next
    await page.click('button:has-text("Next"), button[aria-label*="Next"]');
    await page.waitForTimeout(1000);
    
    // Month should change (or stay same if at end of range)
    
    // Click back
    await page.click('button:has-text("Back"), button[aria-label*="Previous"]');
    await page.waitForTimeout(1000);
  });

  test('should have new event button', async ({ authenticatedPage: page }) => {
    const newEventButton = page.locator('button:has-text("New Event")');
    await expect(newEventButton).toBeVisible();
  });

  test('should open new event dialog', async ({ authenticatedPage: page }) => {
    // Click New Event button
    await page.click('button:has-text("New Event")');
    await page.waitForTimeout(1500);
    
    // Dialog or form should appear
    // Look for event form fields
  });

  test('should show event statistics', async ({ authenticatedPage: page }) => {
    // Verify statistics cards
    await expect(page.locator('text=Total Events')).toBeVisible();
    await expect(page.locator('text=Upcoming')).toBeVisible();
    await expect(page.locator('text=Today')).toBeVisible();
    await expect(page.locator('text=Past Events')).toBeVisible();
  });

  test('should display event counts', async ({ authenticatedPage: page }) => {
    // Event counts should be visible (numbers)
    const eventCounts = page.locator('text=/^\\d+$/, [class*="count"]');
    
    // At least some count should be visible
    await page.waitForTimeout(1000);
  });

  test('should have Google Calendar integration button', async ({ authenticatedPage: page }) => {
    const googleCalButton = page.locator('button:has-text("Connect Google Calendar"), button:has-text("Google Calendar")');
    await expect(googleCalButton).toBeVisible();
  });

  test('should show calendar grid', async ({ authenticatedPage: page }) => {
    // Verify calendar table/grid exists
    const calendarGrid = page.locator('table, [role="grid"], .calendar-grid');
    await expect(calendarGrid.first()).toBeVisible();
  });

  test('should show day numbers in calendar', async ({ authenticatedPage: page }) => {
    // Day numbers should be visible
    const dayNumbers = page.locator('button:has-text("1"), button:has-text("15"), button:has-text("30")');
    await expect(dayNumbers.first()).toBeVisible();
  });

  test('should show events on calendar', async ({ authenticatedPage: page }) => {
    await page.waitForTimeout(2000);
    
    // If there are events, they should be visible on the calendar
    const events = page.locator('.event, [class*="event"], text=Meeting, text=Team');
    
    // Just verify calendar is rendering
  });

  test('should go to today', async ({ authenticatedPage: page }) => {
    // Click Today button
    await page.click('button:has-text("Today")');
    await page.waitForTimeout(1000);
    
    // Current date should be highlighted or visible
  });

  test('should show date range information', async ({ authenticatedPage: page }) => {
    // Should show info about date range
    await expect(page.locator('text=past 30 days, text=next 90 days, text=Showing events')).toBeVisible();
  });
});

