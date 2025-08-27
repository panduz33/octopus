import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class InventoryPage extends Page {
    /**
     * define selectors using getter methods
     */
    get pageTitle () {
        return $('.title');
    }

    get menuButton () {
        return $('#react-burger-menu-btn');
    }

    get logoutLink () {
        return $('#logout_sidebar_link');
    }

    get inventoryItems () {
        return $$('.inventory_item');
    }

    get addToCartButtons () {
        return $$('[data-test*="add-to-cart"]');
    }

    get shoppingCartLink () {
        return $('.shopping_cart_link');
    }

    get shoppingCartBadge () {
        return $('.shopping_cart_badge');
    }

    /**
     * Add first item to cart
     */
    async addFirstItemToCart () {
        const firstAddButton = await this.addToCartButtons[0];
        await firstAddButton.click();
    }

    /**
     * Get cart item count
     */
    async getCartItemCount () {
        try {
            return await this.shoppingCartBadge.getText();
        } catch (error) {
            return '0';
        }
    }

    /**
     * Logout from the application
     */
    async logout () {
        await this.menuButton.click();
        
        // Wait for menu to animate open and logout link to be clickable
        await this.logoutLink.waitForDisplayed({ timeout: 5000 });
        await browser.pause(1000); // Wait for animation
        
        // Try to click logout - use JavaScript click if regular click fails
        try {
            await this.logoutLink.click();
        } catch (error) {
            // Fallback to JavaScript click if element not interactable
            await browser.execute((element) => {
                element.click();
            }, await this.logoutLink);
        }
    }
}

export default new InventoryPage();