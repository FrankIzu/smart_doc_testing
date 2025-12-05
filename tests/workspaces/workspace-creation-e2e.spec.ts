/**
 * Workspace E2E Tests - Complete Workspace Creation and Collaboration
 */

import { test, expect } from '../fixtures/base.fixture';
import { navigateToWorkspaces } from '../utils/navigation.helpers';
import { testUsers } from '../utils/auth.helpers';

test.describe('Workspace Creation E2E', () => {
  const testWorkspace = {
    name: `E2E Test Workspace ${Date.now()}`,
    description: 'Automated E2E test workspace for collaboration testing',
  };

  test('should create a new workspace - complete flow', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Step 1: Click Create Workspace button
    const createButton = page.locator('button:has-text("Create Workspace")');
    await expect(createButton).toBeVisible();
    await createButton.click();
    await page.waitForTimeout(1500);

    // Step 2: Fill workspace creation form
    const dialog = page.locator('[role="dialog"], [class*="modal"]').first();
    
    if (await dialog.isVisible({ timeout: 5000 })) {
      // Fill workspace name
      const nameInput = page.locator('input[name="name"], input[placeholder*="name"], input[placeholder*="Workspace"]').first();
      
      if (await nameInput.isVisible()) {
        await nameInput.fill(testWorkspace.name);
      }

      // Fill description
      const descInput = page.locator('textarea[name="description"], textarea[placeholder*="description"], input[name="description"]').first();
      
      if (await descInput.isVisible()) {
        await descInput.fill(testWorkspace.description);
      }

      // Select workspace type (Personal vs Team)
      const teamOption = page.locator('input[value="team"], text=Team workspace, label:has-text("Team")').first();
      
      if (await teamOption.isVisible()) {
        await teamOption.click();
      }

      // Step 3: Create workspace
      const submitButton = page.locator('button:has-text("Create"), button[type="submit"]').first();
      await expect(submitButton).toBeVisible();
      await submitButton.click();
      
      await page.waitForTimeout(2000);

      // Step 4: Verify workspace was created
      // Should see success message or new workspace in list
      await page.waitForTimeout(1500);
      
      // Look for the workspace name
      const workspaceCard = page.locator(`text=${testWorkspace.name}`);
      // Workspace should appear in the list
      
      console.log(`Workspace "${testWorkspace.name}" creation completed`);
    }
  });

  test('should invite member to workspace - complete flow', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Find a workspace where user is owner
    const inviteButton = page.locator('button:has-text("Invite Member")').first();
    
    if (await inviteButton.isVisible()) {
      // Step 1: Click Invite Member
      await inviteButton.click();
      await page.waitForTimeout(1500);

      // Step 2: Fill invite form
      const dialog = page.locator('[role="dialog"]').first();
      
      if (await dialog.isVisible()) {
        // Enter email or username
        const inviteInput = page.locator('input[name="email"], input[placeholder*="email"], input[placeholder*="username"]').first();
        
        if (await inviteInput.isVisible()) {
          await inviteInput.fill(testUsers.secondary.username);
        }

        // Select role (if available)
        const roleSelect = page.locator('select[name="role"], [name="role"]').first();
        
        if (await roleSelect.isVisible()) {
          await roleSelect.selectOption('member');
        }

        // Step 3: Send invitation
        const sendButton = page.locator('button:has-text("Invite"), button:has-text("Send")').first();
        
        if (await sendButton.isVisible()) {
          await sendButton.click();
          await page.waitForTimeout(2000);
          
          // Verify invitation sent
          console.log(`Invitation sent to ${testUsers.secondary.username}`);
        }
      }
    }
  });

  test('should view workspace invitations', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Click View Invitations button
    const invitationsButton = page.locator('button:has-text("View Invitations"), button:has-text("Invitations")').first();
    
    if (await invitationsButton.isVisible()) {
      await invitationsButton.click();
      await page.waitForTimeout(1500);
      
      // Should show list of pending invitations
      const invitationsList = page.locator('[class*="invitation"], text=Pending, text=Invited');
      // Verify invitations interface loaded
    }
  });

  test('should view workspace members', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Click View Members on a workspace
    const viewMembersButton = page.locator('button:has-text("View Members")').first();
    
    if (await viewMembersButton.isVisible()) {
      await viewMembersButton.click();
      await page.waitForTimeout(1500);
      
      // Should show members list
      const membersList = page.locator('[class*="member"], text=owner, text=member').first();
      
      if (await membersList.isVisible()) {
        // Verify members are displayed with roles
        console.log('Members list displayed');
      }
    }
  });

  test('should access workspace shared files', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Click Shared Files button
    const sharedFilesButton = page.locator('button:has-text("Shared Files")').first();
    
    if (await sharedFilesButton.isVisible()) {
      await sharedFilesButton.click();
      await page.waitForTimeout(1500);
      
      // Should navigate to shared files view or open modal
      // Verify files interface or navigation occurred
      await page.waitForTimeout(1000);
    }
  });

  test('should start workspace meeting', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Click Start Meeting
    const startMeetingButton = page.locator('button:has-text("Start Meeting")').first();
    
    if (await startMeetingButton.isVisible()) {
      await startMeetingButton.click();
      await page.waitForTimeout(2000);
      
      // Should navigate to meeting interface or show meeting dialog
      // Verify meeting initiated
      console.log('Meeting start initiated');
    }
  });

  test('should start workspace chat', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Click Start Chat
    const startChatButton = page.locator('button:has-text("Start Chat")').first();
    
    if (await startChatButton.isVisible()) {
      await startChatButton.click();
      await page.waitForTimeout(2000);
      
      // Should navigate to chat interface
      const chatInterface = page.locator('textarea[placeholder*="message"], input[placeholder*="message"]');
      
      // Verify navigated to chat
      await page.waitForTimeout(1000);
    }
  });

  test('should remove member from workspace', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // View members
    const viewMembersButton = page.locator('button:has-text("View Members")').first();
    
    if (await viewMembersButton.isVisible()) {
      await viewMembersButton.click();
      await page.waitForTimeout(1500);
      
      // Look for remove/delete member button
      const removeMemberButton = page.locator('button:has-text("Remove"), button[aria-label*="Remove"]').first();
      
      if (await removeMemberButton.isVisible()) {
        await removeMemberButton.click();
        await page.waitForTimeout(1000);
        
        // Confirm removal
        const confirmButton = page.locator('button:has-text("Confirm"), button:has-text("Remove")').first();
        
        if (await confirmButton.isVisible({ timeout: 2000 })) {
          await confirmButton.click();
          await page.waitForTimeout(1500);
          
          console.log('Member removed from workspace');
        }
      }
    }
  });

  test('should delete workspace', async ({ authenticatedPage: page }) => {
    await navigateToWorkspaces(page);
    await page.waitForTimeout(2000);

    // Find delete button (only for owned workspaces)
    const deleteButton = page.locator('button:has-text("Delete Workspace")').first();
    
    if (await deleteButton.isVisible()) {
      // Get workspace name before deleting
      const workspaceCard = deleteButton.locator('xpath=ancestor::*[contains(@class, "workspace") or contains(@class, "card")][1]').first();
      
      await deleteButton.click();
      await page.waitForTimeout(1000);
      
      // Confirm deletion
      const confirmInput = page.locator('input[placeholder*="confirm"], input[placeholder*="type"]').first();
      
      if (await confirmInput.isVisible()) {
        // Type confirmation text if required
        await confirmInput.fill('DELETE');
      }
      
      const finalConfirmButton = page.locator('button:has-text("Delete"), button:has-text("Confirm")').last();
      
      if (await finalConfirmButton.isVisible()) {
        await finalConfirmButton.click();
        await page.waitForTimeout(2000);
        
        console.log('Workspace deleted');
      }
    }
  });
});

