import { $ } from '@wdio/globals'
import MobileBasePage from './MobileBasePage.js'

/**
 * Mobile login page containing specific selectors and methods
 */
class MobileLoginPage extends MobileBasePage {
    /**
     * Define selectors using getter methods for mobile elements
     * Using accessibility IDs which are the preferred locator strategy for mobile
     */
    get usernameInput() {
        return $('~username-input');
    }

    get passwordInput() {
        return $('~password-input');
    }

    get loginButton() {
        return $('~login-button');
    }

    get errorMessage() {
        return $('~error-message');
    }

    get forgotPasswordLink() {
        return $('~forgot-password-link');
    }

    /**
     * Login with username and password
     * @param {string} username - Username to login with
     * @param {string} password - Password to login with
     */
    async login(username, password) {
        await this.setText(this.usernameInput, username);
        await this.setText(this.passwordInput, password);
        await this.hideKeyboard();
        await this.tap(this.loginButton);
    }

    /**
     * Get error message text
     * @returns {Promise<string>} Error message text
     */
    async getErrorMessage() {
        return await this.getText(this.errorMessage);
    }

    /**
     * Check if login button is displayed
     * @returns {Promise<boolean>} True if login button is visible
     */
    async isLoginButtonDisplayed() {
        return await this.isDisplayed(this.loginButton);
    }

    /**
     * Tap forgot password link
     */
    async tapForgotPassword() {
        await this.tap(this.forgotPasswordLink);
    }
}

export default new MobileLoginPage();