import { browser } from '@wdio/globals'

/**
 * Base page class for mobile applications containing common methods
 * that are shared across all mobile page objects
 */
export default class MobileBasePage {
    constructor() {
        this.timeout = 15000;
    }

    /**
     * Wait for an element to be displayed
     * @param {WebdriverIO.Element} element - The element to wait for
     * @param {number} timeout - Custom timeout in milliseconds
     */
    async waitForElement(element, timeout = this.timeout) {
        await element.waitForDisplayed({ timeout });
    }

    /**
     * Tap on an element
     * @param {WebdriverIO.Element} element - The element to tap
     */
    async tap(element) {
        await this.waitForElement(element);
        await element.click();
    }

    /**
     * Set text value to an input field
     * @param {WebdriverIO.Element} element - The input element
     * @param {string} text - Text to set
     */
    async setText(element, text) {
        await this.waitForElement(element);
        await element.setValue(text);
    }

    /**
     * Get text from an element
     * @param {WebdriverIO.Element} element - The element to get text from
     * @returns {Promise<string>} The element text
     */
    async getText(element) {
        await this.waitForElement(element);
        return await element.getText();
    }

    /**
     * Check if element is displayed
     * @param {WebdriverIO.Element} element - The element to check
     * @returns {Promise<boolean>} True if displayed
     */
    async isDisplayed(element) {
        try {
            return await element.isDisplayed();
        } catch (error) {
            return false;
        }
    }

    /**
     * Perform swipe gesture
     * @param {string} direction - Direction to swipe (up, down, left, right)
     * @param {number} distance - Distance factor (0.1 to 1.0)
     */
    async swipe(direction, distance = 0.5) {
        const { width, height } = await browser.getWindowSize();
        let startX, startY, endX, endY;

        switch (direction) {
            case 'up':
                startX = width / 2;
                startY = height * 0.8;
                endX = width / 2;
                endY = height * 0.2;
                break;
            case 'down':
                startX = width / 2;
                startY = height * 0.2;
                endX = width / 2;
                endY = height * 0.8;
                break;
            case 'left':
                startX = width * 0.8;
                startY = height / 2;
                endX = width * 0.2;
                endY = height / 2;
                break;
            case 'right':
                startX = width * 0.2;
                startY = height / 2;
                endX = width * 0.8;
                endY = height / 2;
                break;
            default:
                throw new Error(`Invalid direction: ${direction}`);
        }

        await browser.touchAction([
            { action: 'press', x: startX, y: startY },
            { action: 'wait', ms: 1000 },
            { action: 'moveTo', x: endX, y: endY },
            { action: 'release' }
        ]);
    }

    /**
     * Hide device keyboard
     */
    async hideKeyboard() {
        try {
            await browser.hideKeyboard();
        } catch (error) {
            // Keyboard might already be hidden
            console.log('Keyboard hide failed or already hidden');
        }
    }
}