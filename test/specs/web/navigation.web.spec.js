import { expect } from '@wdio/globals'
import LoginPage from '../../pageobjects/login.page.js'
import InventoryPage from '../../pageobjects/inventory.page.js'

describe('Web Navigation Tests', () => {
    it('should navigate to login page and verify elements', async () => {
        await LoginPage.open();
        
        // Verify page title
        await expect(browser).toHaveTitle('Swag Labs');
        
        // Verify login form elements are present
        await expect(LoginPage.inputUsername).toBeDisplayed();
        await expect(LoginPage.inputPassword).toBeDisplayed();
        await expect(LoginPage.btnSubmit).toBeDisplayed();
    });

    it('should handle form validation', async () => {
        await LoginPage.open();
        
        // Try to login with empty credentials
        await LoginPage.login('', '');
        
        // Should still be on login page (no navigation occurred)
        await expect(LoginPage.btnSubmit).toBeDisplayed();
    });

    it('should show error for invalid login', async () => {
        await LoginPage.open();
        
        // Login with invalid credentials
        await LoginPage.login('invalid_user', 'wrong_password');
        
        // Should display error message
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveText(
            expect.stringContaining('Username and password do not match')
        );
    });

    it('should navigate to inventory page after successful login', async () => {
        await LoginPage.open();
        
        // Login with valid credentials
        await LoginPage.login('standard_user', 'secret_sauce');
        
        // Should be redirected to inventory page
        await expect(InventoryPage.pageTitle).toBeDisplayed();
        await expect(InventoryPage.pageTitle).toHaveText('Products');
        
        // Verify URL changed
        const currentUrl = await browser.getUrl();
        await expect(currentUrl).toContain('/inventory.html');
    });

    it('should handle browser navigation', async () => {
        await LoginPage.open();
        
        // Login successfully
        await LoginPage.login('standard_user', 'secret_sauce');
        
        // Verify we're on inventory page
        await expect(InventoryPage.pageTitle).toBeExisting();
        
        // Navigate back
        await browser.back();
        
        // Should be back on login page
        await expect(LoginPage.btnSubmit).toBeDisplayed();
        
        // Navigate forward
        await browser.forward();
        
        // Should be on inventory page again
        await expect(InventoryPage.pageTitle).toBeExisting();
    });

    it('should refresh page and maintain state', async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        
        // Verify login success
        await expect(InventoryPage.pageTitle).toBeExisting();
        
        // Refresh the page
        await browser.refresh();
        
        // Should still be on inventory page (session maintained)
        const currentUrl = await browser.getUrl();
        await expect(currentUrl).toContain('/inventory.html');
    });

    it('should handle multiple browser windows', async () => {
        await LoginPage.open();
        
        // Open new window
        await browser.newWindow('https://www.saucedemo.com/');
        
        // Get all window handles
        const windowHandles = await browser.getWindowHandles();
        await expect(windowHandles).toHaveLength(2);
        
        // Switch between windows
        await browser.switchToWindow(windowHandles[0]);
        await expect(LoginPage.inputUsername).toBeDisplayed();
        
        await browser.switchToWindow(windowHandles[1]);
        await expect(LoginPage.inputUsername).toBeDisplayed();
        
        // Close the second window
        await browser.closeWindow();
        
        // Switch back to first window
        await browser.switchToWindow(windowHandles[0]);
        await expect(LoginPage.inputUsername).toBeDisplayed();
    });
});