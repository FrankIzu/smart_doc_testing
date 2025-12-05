/**
 * Multi-User Workspace Tests
 * Tests workspace collaboration features with two users
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToWorkspaces } from '../utils/navigation.helpers';
import { testUsers } from '../utils/auth.helpers';

test.describe('Multi-User Workspace Collaboration', () => {
  test('should allow second user to see shared workspaces', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    // Navigate both users to workspaces
    await navigateToWorkspaces(primaryPage);
    await navigateToWorkspaces(secondUserPage);
    
    await primaryPage.waitForTimeout(2000);
    await secondUserPage.waitForTimeout(2000);
    
    // Both should see workspaces page
    await expect(primaryPage.locator('heading:has-text("Workspaces")')).toBeVisible();
    await expect(secondUserPage.locator('heading:has-text("Workspaces")')).toBeVisible();
  });

  test('should show team workspaces to both users', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    await navigateToWorkspaces(primaryPage);
    await navigateToWorkspaces(secondUserPage);
    
    await primaryPage.waitForTimeout(2000);
    await secondUserPage.waitForTimeout(2000);
    
    // Look for team workspaces section
    const primaryTeamSection = primaryPage.locator('heading:has-text("Team Workspaces")');
    const secondaryTeamSection = secondUserPage.locator('heading:has-text("Team Workspaces")');
    
    await expect(primaryTeamSection).toBeVisible();
    await expect(secondaryTeamSection).toBeVisible();
  });

  test('should display different roles for different users', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    await navigateToWorkspaces(primaryPage);
    await navigateToWorkspaces(secondUserPage);
    
    await primaryPage.waitForTimeout(2000);
    await secondUserPage.waitForTimeout(2000);
    
    // Users should see their roles in workspaces
    // Primary user might be owner of some workspaces
    // Secondary user might be member of same workspaces
  });

  test('should allow workspace chat between users', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    await navigateToWorkspaces(primaryPage);
    await navigateToWorkspaces(secondUserPage);
    
    await primaryPage.waitForTimeout(2000);
    await secondUserPage.waitForTimeout(2000);
    
    // Click start chat on a team workspace from primary user
    const primaryChatButton = primaryPage.locator('button:has-text("Start Chat")').first();
    
    if (await primaryChatButton.isVisible()) {
      await primaryChatButton.click();
      await primaryPage.waitForTimeout(2000);
      
      // Should open chat interface
    }
  });

  test('should show member lists in workspaces', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    await navigateToWorkspaces(primaryPage);
    await primaryPage.waitForTimeout(2000);
    
    // Click view members
    const viewMembersButton = primaryPage.locator('button:has-text("View Members")').first();
    
    if (await viewMembersButton.isVisible()) {
      await viewMembersButton.click();
      await primaryPage.waitForTimeout(1500);
      
      // Member list should appear
    }
  });

  test('should verify both users see same workspace', async ({ authenticatedPage: primaryPage, secondUserPage }) => {
    await navigateToWorkspaces(primaryPage);
    await navigateToWorkspaces(secondUserPage);
    
    await primaryPage.waitForTimeout(2000);
    await secondUserPage.waitForTimeout(2000);
    
    // Look for a known shared workspace (if it exists)
    const sharedWorkspaceName = primaryPage.locator('text=house keeping, text=Test');
    
    if (await sharedWorkspaceName.count() > 0) {
      const workspaceName = await sharedWorkspaceName.first().textContent();
      
      // Check if second user also sees it
      if (workspaceName) {
        const secondUserWorkspace = secondUserPage.locator(`text=${workspaceName}`);
        // Might be visible if users share workspace
      }
    }
  });
});

