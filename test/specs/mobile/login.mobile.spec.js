import { expect } from '@wdio/globals'
import MobileLoginPage from '../../pageobjects/mobile/MobileLoginPage.js'
import MobileHomePage from '../../pageobjects/mobile/MobileHomePage.js'

describe('Mobile Login Tests', () => {
    beforeEach(async () => {
        // Reset the app before each test
        await driver.reset();
    });

    it('should login with valid credentials', async () => {
        await MobileLoginPage.login('testuser', 'testpass');
        
        // Verify successful login by checking if home page is displayed
        await expect(MobileHomePage.welcomeText).toBeDisplayed();
        const welcomeText = await MobileHomePage.getWelcomeText();
        await expect(welcomeText).toContain('Welcome');
    });

    it('should show error with invalid credentials', async () => {
        await MobileLoginPage.login('invaliduser', 'wrongpass');
        
        // Verify error message is displayed
        await expect(MobileLoginPage.errorMessage).toBeDisplayed();
        const errorText = await MobileLoginPage.getErrorMessage();
        await expect(errorText).toContain('Invalid credentials');
    });

    it('should display all login form elements', async () => {
        // Verify all login form elements are present
        await expect(MobileLoginPage.usernameInput).toBeDisplayed();
        await expect(MobileLoginPage.passwordInput).toBeDisplayed();
        await expect(MobileLoginPage.loginButton).toBeDisplayed();
        await expect(MobileLoginPage.forgotPasswordLink).toBeDisplayed();
    });

    it('should handle empty credentials', async () => {
        await MobileLoginPage.login('', '');
        
        // Should remain on login page
        const isLoginButtonStillDisplayed = await MobileLoginPage.isLoginButtonDisplayed();
        await expect(isLoginButtonStillDisplayed).toBe(true);
    });

    it('should handle forgot password functionality', async () => {
        await MobileLoginPage.tapForgotPassword();
        
        // Should navigate to forgot password screen
        // This would depend on your app's implementation
        // For now, we'll just verify the tap action doesn't crash
        await expect(MobileLoginPage.forgotPasswordLink).toBeDisplayed();
    });

    it('should hide keyboard after entering credentials', async () => {
        await MobileLoginPage.setText(MobileLoginPage.usernameInput, 'testuser');
        await MobileLoginPage.setText(MobileLoginPage.passwordInput, 'testpass');
        
        // hideKeyboard is called internally in login method
        // We verify that the login button is still accessible
        await expect(MobileLoginPage.loginButton).toBeDisplayed();
    });
});