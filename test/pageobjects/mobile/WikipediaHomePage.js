import MobileBasePage from './MobileBasePage.js'

/**
 * Wikipedia Home page containing specific selectors and methods
 */
class WikipediaHomePage extends MobileBasePage {
    /**
     * Define selectors using getter methods for Wikipedia app elements
     */
    get searchContainer() {
        return $('~Search Wikipedia');
    }

    get searchInput() {
        return $('//*[@resource-id="org.wikipedia:id/search_src_text"]');
    }

    get searchButton() {
        return $('//*[@resource-id="org.wikipedia:id/search_toolbar"]');
    }

    get skipOnboardingButton() {
        return $('//*[@resource-id="org.wikipedia:id/fragment_onboarding_skip_button"]');
    }

    get continueButton() {
        return $('//*[@resource-id="org.wikipedia:id/fragment_onboarding_forward_button"]');
    }

    get getStartedButton() {
        return $('//*[@text="Get started"]');
    }

    get doneButton() {
        return $('//*[@text="Done"]');
    }

    get mainPageTitle() {
        return $('//*[@text="Wikipedia"]');
    }

    get featuredArticle() {
        return $('//*[@resource-id="org.wikipedia:id/view_featured_article_card"]');
    }

    get randomButton() {
        return $('//*[@resource-id="org.wikipedia:id/main_drawer_account_name" or @content-desc="Random"]');
    }

    get menuButton() {
        return $('~More options');
    }

    get settingsMenuItem() {
        return $('//*[@text="Settings"]');
    }

    /**
     * Handle onboarding screens if they appear
     */
    async skipOnboardingIfPresent() {
        try {
            // Check for skip button and click if present
            if (await this.isDisplayed(this.skipOnboardingButton)) {
                await this.tap(this.skipOnboardingButton);
                await driver.pause(2000);
            }

            // Handle multiple continue screens
            for (let i = 0; i < 3; i++) {
                if (await this.isDisplayed(this.continueButton)) {
                    await this.tap(this.continueButton);
                    await driver.pause(2000);
                } else {
                    break;
                }
            }

            // Handle get started button
            if (await this.isDisplayed(this.getStartedButton)) {
                await this.tap(this.getStartedButton);
                await driver.pause(2000);
            }

            // Handle done button
            if (await this.isDisplayed(this.doneButton)) {
                await this.tap(this.doneButton);
                await driver.pause(2000);
            }
        } catch (error) {
            console.log('Onboarding screens handled or not present');
        }
    }

    /**
     * Perform search
     * @param {string} searchTerm - Term to search for
     */
    async search(searchTerm) {
        await this.skipOnboardingIfPresent();
        
        // Try different search entry points
        try {
            await this.tap(this.searchContainer);
        } catch (error) {
            try {
                await this.tap(this.searchInput);
            } catch (error2) {
                await this.tap(this.searchButton);
            }
        }
        
        await driver.pause(1000);
        
        // Type search term
        await this.setText(this.searchInput, searchTerm);
        await driver.pause(1000);
        
        // Press enter or search
        await driver.pressKeyCode(66); // Enter key
    }

    /**
     * Check if app is on main page
     * @returns {Promise<boolean>} True if on main page
     */
    async isOnMainPage() {
        try {
            await this.skipOnboardingIfPresent();
            return await this.isDisplayed(this.searchContainer) || 
                   await this.isDisplayed(this.mainPageTitle) ||
                   await this.isDisplayed(this.featuredArticle);
        } catch (error) {
            return false;
        }
    }

    /**
     * Open app menu
     */
    async openMenu() {
        await this.tap(this.menuButton);
        await driver.pause(1000);
    }

    /**
     * Navigate to settings
     */
    async goToSettings() {
        await this.openMenu();
        await this.tap(this.settingsMenuItem);
    }

    /**
     * Get featured article title
     * @returns {Promise<string>} Featured article title
     */
    async getFeaturedArticleTitle() {
        await this.skipOnboardingIfPresent();
        try {
            const titleElement = $('//*[@resource-id="org.wikipedia:id/view_featured_article_card"]//*[@resource-id="org.wikipedia:id/view_card_header_title"]');
            return await this.getText(titleElement);
        } catch (error) {
            return 'Featured article not found';
        }
    }
}

export default new WikipediaHomePage();