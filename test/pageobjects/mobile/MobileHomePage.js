import { $ } from '@wdio/globals'
import MobileBasePage from './MobileBasePage.js'

/**
 * Mobile home page containing specific selectors and methods
 */
class MobileHomePage extends MobileBasePage {
    /**
     * Define selectors using getter methods for mobile elements
     */
    get welcomeText() {
        return $('~welcome-text');
    }

    get menuButton() {
        return $('~menu-button');
    }

    get logoutButton() {
        return $('~logout-button');
    }

    get profileButton() {
        return $('~profile-button');
    }

    get settingsButton() {
        return $('~settings-button');
    }

    get navigationDrawer() {
        return $('~navigation-drawer');
    }

    /**
     * Get welcome text
     * @returns {Promise<string>} Welcome message text
     */
    async getWelcomeText() {
        return await this.getText(this.welcomeText);
    }

    /**
     * Open navigation menu
     */
    async openMenu() {
        await this.tap(this.menuButton);
        await this.waitForElement(this.navigationDrawer);
    }

    /**
     * Navigate to profile
     */
    async goToProfile() {
        await this.openMenu();
        await this.tap(this.profileButton);
    }

    /**
     * Navigate to settings
     */
    async goToSettings() {
        await this.openMenu();
        await this.tap(this.settingsButton);
    }

    /**
     * Logout from the application
     */
    async logout() {
        await this.openMenu();
        await this.tap(this.logoutButton);
    }

    /**
     * Check if user is logged in by verifying menu button presence
     * @returns {Promise<boolean>} True if logged in
     */
    async isLoggedIn() {
        return await this.isDisplayed(this.menuButton);
    }

    /**
     * Check if welcome text contains specific user name
     * @param {string} username - Expected username in welcome message
     * @returns {Promise<boolean>} True if username is in welcome text
     */
    async isWelcomeTextForUser(username) {
        const welcomeText = await this.getWelcomeText();
        return welcomeText.includes(username);
    }
}

export default new MobileHomePage();