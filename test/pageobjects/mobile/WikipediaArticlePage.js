import MobileBasePage from './MobileBasePage.js'

/**
 * Wikipedia Article page containing article content and actions
 */
class WikipediaArticlePage extends MobileBasePage {
    /**
     * Define selectors using getter methods for article page elements
     */
    get articleTitle() {
        return $('//*[@resource-id="org.wikipedia:id/view_page_title_text"]');
    }

    get articleContent() {
        return $('//*[@resource-id="org.wikipedia:id/content"]');
    }

    get shareButton() {
        return $('~Share');
    }

    get bookmarkButton() {
        return $('~Save');
    }

    get menuButton() {
        return $('~More options');
    }

    get backButton() {
        return $('~Navigate up');
    }

    get searchInArticleButton() {
        return $('//*[@text="Find in page"]');
    }

    get tableOfContentsButton() {
        return $('//*[@content-desc="Table of contents"]');
    }

    get languageButton() {
        return $('//*[@content-desc="Language"]');
    }

    get firstParagraph() {
        return $('//*[@resource-id="org.wikipedia:id/content"]//*[contains(@class, "pcs-edit-section-body")][1]//p[1]');
    }

    get infoBox() {
        return $('//*[contains(@class, "pcs-infobox")]');
    }

    get images() {
        return $$('//*[@resource-id="org.wikipedia:id/content"]//img');
    }

    get references() {
        return $$('//*[contains(@class, "pcs-edit-section-title") and contains(text(), "References")]');
    }

    get externalLinks() {
        return $$('//a[starts-with(@href, "http")]');
    }

    /**
     * Get article title
     * @returns {Promise<string>} Article title text
     */
    async getArticleTitle() {
        await this.waitForElement(this.articleTitle);
        return await this.getText(this.articleTitle);
    }

    /**
     * Check if article content is loaded
     * @returns {Promise<boolean>} True if article content is visible
     */
    async isArticleLoaded() {
        try {
            await this.waitForElement(this.articleTitle, 10000);
            await this.waitForElement(this.articleContent, 10000);
            return true;
        } catch (error) {
            return false;
        }
    }

    /**
     * Share the article
     */
    async shareArticle() {
        await this.tap(this.shareButton);
        await driver.pause(1000);
    }

    /**
     * Bookmark/save the article
     */
    async bookmarkArticle() {
        await this.tap(this.bookmarkButton);
        await driver.pause(1000);
    }

    /**
     * Go back to previous screen
     */
    async goBack() {
        await this.tap(this.backButton);
        await driver.pause(1000);
    }

    /**
     * Open article menu
     */
    async openMenu() {
        await this.tap(this.menuButton);
        await driver.pause(1000);
    }

    /**
     * Open table of contents
     */
    async openTableOfContents() {
        await this.tap(this.tableOfContentsButton);
        await driver.pause(1000);
    }

    /**
     * Open language selection
     */
    async openLanguageSelection() {
        await this.tap(this.languageButton);
        await driver.pause(1000);
    }

    /**
     * Get first paragraph text (partial)
     * @returns {Promise<string>} First paragraph text
     */
    async getFirstParagraphText() {
        try {
            // Try multiple selectors for the first paragraph
            const selectors = [
                '//*[@resource-id="org.wikipedia:id/content"]//p[1]',
                '//*[@class="pcs-edit-section-body"]//p[1]',
                '//*[contains(@class, "content")]//p[1]'
            ];

            for (const selector of selectors) {
                try {
                    const element = $(selector);
                    if (await this.isDisplayed(element)) {
                        const text = await this.getText(element);
                        if (text && text.length > 10) {
                            return text.substring(0, 100) + '...'; // Return first 100 chars
                        }
                    }
                } catch (e) {
                    continue;
                }
            }
            
            return 'Article content found but text extraction failed';
        } catch (error) {
            return 'Could not retrieve article text';
        }
    }

    /**
     * Scroll down on the article
     */
    async scrollDown() {
        await this.swipe('up');
        await driver.pause(1000);
    }

    /**
     * Scroll up on the article
     */
    async scrollUp() {
        await this.swipe('down');
        await driver.pause(1000);
    }

    /**
     * Check if article has images
     * @returns {Promise<boolean>} True if article contains images
     */
    async hasImages() {
        try {
            const images = await this.images;
            return images.length > 0;
        } catch (error) {
            return false;
        }
    }

    /**
     * Get number of images in article
     * @returns {Promise<number>} Number of images
     */
    async getImageCount() {
        try {
            const images = await this.images;
            return images.length;
        } catch (error) {
            return 0;
        }
    }

    /**
     * Find text in article
     * @param {string} searchText - Text to find
     */
    async findInPage(searchText) {
        await this.openMenu();
        await this.tap(this.searchInArticleButton);
        await driver.pause(1000);
        
        // Type search text in find dialog
        const findInput = $('//*[@resource-id="org.wikipedia:id/search_src_text"]');
        await this.setText(findInput, searchText);
    }
}

export default new WikipediaArticlePage();