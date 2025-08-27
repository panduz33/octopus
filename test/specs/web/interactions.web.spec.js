import { expect } from '@wdio/globals'
import { browser } from '@wdio/globals'
import LoginPage from '../../pageobjects/login.page.js'
import InventoryPage from '../../pageobjects/inventory.page.js'

describe('Web Interactions Tests', () => {
    beforeEach(async () => {
        await LoginPage.open();
        await LoginPage.login('standard_user', 'secret_sauce');
        await expect(InventoryPage.pageTitle).toBeDisplayed();
    });

    it('should interact with inventory items', async () => {
        // Verify inventory items are displayed
        await expect(InventoryPage.inventoryItems[0]).toBeDisplayed();
        
        // Get initial cart count
        const initialCartCount = await InventoryPage.getCartItemCount();
        
        // Add first item to cart
        await InventoryPage.addFirstItemToCart();
        
        // Verify cart count increased
        await expect(InventoryPage.shoppingCartBadge).toBeDisplayed();
        const newCartCount = await InventoryPage.getCartItemCount();
        await expect(parseInt(newCartCount)).toBeGreaterThan(parseInt(initialCartCount));
    });

    it('should handle shopping cart interactions', async () => {
        // Add item to cart
        await InventoryPage.addFirstItemToCart();
        
        // Click shopping cart
        await InventoryPage.shoppingCartLink.click();
        
        // Verify we're on cart page
        const currentUrl = await browser.getUrl();
        await expect(currentUrl).toContain('/cart.html');
        
        // Verify cart page title
        const cartTitle = $('.title');
        await expect(cartTitle).toHaveText('Your Cart');
    });

    it('should handle sorting functionality', async () => {
        const sortDropdown = $('[data-test="product_sort_container"]');
        
        // Wait for dropdown to be available
        await sortDropdown.waitForDisplayed();
        
        // Sort by price low to high
        await sortDropdown.selectByVisibleText('Price (low to high)');
        
        // Verify sorting applied
        await expect(sortDropdown).toHaveValue('lohi');
        
        // Sort by name Z to A
        await sortDropdown.selectByVisibleText('Name (Z to A)');
        await expect(sortDropdown).toHaveValue('za');
        
        // Sort by price high to low
        await sortDropdown.selectByVisibleText('Price (high to low)');
        await expect(sortDropdown).toHaveValue('hilo');
        
        // Reset to default (A to Z)
        await sortDropdown.selectByVisibleText('Name (A to Z)');
        await expect(sortDropdown).toHaveValue('az');
    });

    it('should handle product details navigation', async () => {
        // Click on first product name/image to go to details
        const firstProductName = $('.inventory_item_name');
        await firstProductName.waitForDisplayed();
        await firstProductName.click();
        
        // Wait for navigation and verify we're on product details page
        await browser.waitUntil(async () => {
            const currentUrl = await browser.getUrl();
            return currentUrl.includes('inventory-item.html');
        }, {
            timeout: 5000,
            timeoutMsg: 'Expected to navigate to product details page'
        });
        
        // Verify product details elements
        const productName = $('[data-test="inventory-item-name"]');
        const productPrice = $('[data-test="inventory-item-price"]');
        const addToCartButton = $('[data-test^="add-to-cart"]');
        
        await expect(productName).toBeDisplayed();
        await expect(productPrice).toBeDisplayed();
        await expect(addToCartButton).toBeDisplayed();
        
        // Go back to inventory
        const backButton = $('[data-test="back-to-products"]');
        await backButton.click();
        
        // Wait for navigation back to inventory
        await browser.waitUntil(async () => {
            const currentUrl = await browser.getUrl();
            return currentUrl.includes('inventory.html');
        }, {
            timeout: 5000,
            timeoutMsg: 'Expected to navigate back to inventory page'
        });
        
        // Verify we're back on inventory page
        await expect(InventoryPage.pageTitle).toHaveText('Products');
    });

    it('should handle menu navigation', async () => {
        // Open burger menu
        await InventoryPage.menuButton.click();
        
        // Wait for menu to animate open
        await browser.pause(1000);
        
        // Verify menu items are visible
        const allItemsLink = $('#inventory_sidebar_link');
        const aboutLink = $('#about_sidebar_link');
        const logoutLink = $('#logout_sidebar_link');
        const resetLink = $('#reset_sidebar_link');
        
        await allItemsLink.waitForDisplayed({ timeout: 5000 });
        await expect(allItemsLink).toBeDisplayed();
        await expect(aboutLink).toBeDisplayed();
        await expect(logoutLink).toBeDisplayed();
        await expect(resetLink).toBeDisplayed();
        
        // Close menu by clicking outside the menu area
        const inventoryContainer = $('#inventory_container');
        await inventoryContainer.click();
        
        // Wait for menu to animate closed
        await browser.pause(1000);
        
        // Verify menu is closed by checking if menu items are not displayed
        await browser.waitUntil(async () => {
            return !(await allItemsLink.isDisplayed());
        }, {
            timeout: 5000,
            timeoutMsg: 'Menu should be closed'
        });
    });

    it('should handle logout functionality', async () => {
        // Logout using inventory page method
        await InventoryPage.logout();
        
        // Wait for navigation to login page
        await browser.waitUntil(async () => {
            const currentUrl = await browser.getUrl();
            return !currentUrl.includes('inventory.html');
        }, {
            timeout: 5000,
            timeoutMsg: 'Expected to navigate away from inventory page'
        });
        
        // Verify we're back on login page
        await expect(LoginPage.inputUsername).toBeDisplayed();
        await expect(LoginPage.inputPassword).toBeDisplayed();
        await expect(LoginPage.btnSubmit).toBeDisplayed();
        
        // Verify URL
        const currentUrl = await browser.getUrl();
        await expect(currentUrl).toContain('saucedemo.com');
        await expect(currentUrl).not.toContain('inventory.html');
    });

    it('should handle form interactions and validation', async () => {
        // Add item to cart and proceed to checkout
        await InventoryPage.addFirstItemToCart();
        await InventoryPage.shoppingCartLink.click();
        
        // Click checkout button
        const checkoutButton = $('[data-test="checkout"]');
        await checkoutButton.click();
        
        // Verify we're on checkout page
        const pageTitle = $('.title');
        await expect(pageTitle).toHaveText('Checkout: Your Information');
        
        // Try to continue without filling required fields
        const continueButton = $('[data-test="continue"]');
        await continueButton.click();
        
        // Verify error message appears
        const errorMessage = $('[data-test="error"]');
        await expect(errorMessage).toBeDisplayed();
        await expect(errorMessage).toHaveText(
            expect.stringContaining('Error: First Name is required')
        );
        
        // Fill in the form
        const firstNameInput = $('[data-test="firstName"]');
        const lastNameInput = $('[data-test="lastName"]');
        const postalCodeInput = $('[data-test="postalCode"]');
        
        await firstNameInput.setValue('John');
        await lastNameInput.setValue('Doe');
        await postalCodeInput.setValue('12345');
        
        // Continue to next step
        await continueButton.click();
        
        // Verify we're on checkout overview page
        await expect($('.title')).toHaveText('Checkout: Overview');
    });

    it('should handle keyboard interactions', async () => {
        // Use keyboard to navigate and interact
        const firstAddButton = InventoryPage.addToCartButtons[0];
        
        // Focus on the button
        await firstAddButton.click();
        
        // Use keyboard to navigate to cart
        await browser.keys(['Tab', 'Tab']); // Navigate to cart icon
        await browser.keys(['Enter']); // Press enter to click
        
        // Alternative: direct keyboard navigation
        await browser.keys(['Escape']); // Go back if needed
    });

    it('should handle different user types', async () => {
        // Test with different users available in SauceDemo
        await InventoryPage.logout();
        
        // Wait for logout to complete
        await LoginPage.inputUsername.waitForDisplayed({ timeout: 5000 });
        
        // Login with problem user
        await LoginPage.login('problem_user', 'secret_sauce');
        await expect(InventoryPage.pageTitle).toBeDisplayed();
        
        // Logout and try with performance glitch user  
        await InventoryPage.logout();
        await LoginPage.inputUsername.waitForDisplayed({ timeout: 5000 });
        
        await LoginPage.login('performance_glitch_user', 'secret_sauce');
        
        // Performance glitch user is slow, so increase timeout
        await InventoryPage.pageTitle.waitForDisplayed({ timeout: 15000 });
        await expect(InventoryPage.pageTitle).toBeDisplayed();
        
        // Note: Some users like 'locked_out_user' will show error messages
        // which can be tested separately
    });
});