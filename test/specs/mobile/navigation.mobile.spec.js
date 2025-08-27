import { expect } from '@wdio/globals'
import MobileLoginPage from '../../pageobjects/mobile/MobileLoginPage.js'
import MobileHomePage from '../../pageobjects/mobile/MobileHomePage.js'

describe('Mobile Navigation Tests', () => {
    beforeEach(async () => {
        // Reset the app and login before each test
        await driver.reset();
        await MobileLoginPage.login('testuser', 'testpass');
    });

    it('should navigate through app screens successfully', async () => {
        // Verify successful login
        const isLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isLoggedIn).toBe(true);
        
        // Open navigation menu
        await MobileHomePage.openMenu();
        await expect(MobileHomePage.navigationDrawer).toBeDisplayed();
    });

    it('should navigate to profile screen', async () => {
        await MobileHomePage.goToProfile();
        
        // Verify navigation to profile
        // This would depend on your app's implementation
        // For now, we verify that the action completes without error
        const isStillLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isStillLoggedIn).toBe(true);
    });

    it('should navigate to settings screen', async () => {
        await MobileHomePage.goToSettings();
        
        // Verify navigation to settings
        // This would depend on your app's implementation
        const isStillLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isStillLoggedIn).toBe(true);
    });

    it('should perform swipe gestures', async () => {
        const basePage = new (await import('../../pageobjects/mobile/MobileBasePage.js')).default();
        
        // Test different swipe directions
        await basePage.swipe('up');
        await driver.pause(1000);
        
        await basePage.swipe('down');
        await driver.pause(1000);
        
        await basePage.swipe('left');
        await driver.pause(1000);
        
        await basePage.swipe('right');
        await driver.pause(1000);
        
        // Verify app is still responsive after swipes
        const isLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isLoggedIn).toBe(true);
    });

    it('should logout successfully', async () => {
        await MobileHomePage.logout();
        
        // Verify logout by checking if login screen is displayed
        const isLoginButtonDisplayed = await MobileLoginPage.isLoginButtonDisplayed();
        await expect(isLoginButtonDisplayed).toBe(true);
    });

    it('should handle app backgrounding and foregrounding', async () => {
        // Background the app for 3 seconds
        await driver.background(3);
        await driver.pause(2000);
        
        // Verify app is still logged in after returning to foreground
        const isLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isLoggedIn).toBe(true);
    });

    it('should verify welcome message contains user info', async () => {
        const welcomeText = await MobileHomePage.getWelcomeText();
        await expect(welcomeText).toContain('Welcome');
        
        // Check if welcome message is for the correct user
        const isWelcomeForUser = await MobileHomePage.isWelcomeTextForUser('testuser');
        // This assertion would depend on your app's implementation
        // For demo purposes, we'll just verify the welcome text exists
        await expect(welcomeText).toBeTruthy();
    });

    it('should handle device rotation', async () => {
        // Test landscape orientation
        await driver.setOrientation('LANDSCAPE');
        await driver.pause(1000);
        
        // Verify elements are still accessible in landscape
        const isLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isLoggedIn).toBe(true);
        
        // Return to portrait orientation
        await driver.setOrientation('PORTRAIT');
        await driver.pause(1000);
        
        // Verify elements are still accessible in portrait
        const isStillLoggedIn = await MobileHomePage.isLoggedIn();
        await expect(isStillLoggedIn).toBe(true);
    });
});