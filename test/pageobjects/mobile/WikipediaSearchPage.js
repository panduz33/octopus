import MobileBasePage from './MobileBasePage.js'

/**
 * Wikipedia Search page containing search results and related functionality
 */
class WikipediaSearchPage extends MobileBasePage {
    /**
     * Define selectors using getter methods for search page elements
     */
    get searchInput() {
        return $('//*[@resource-id="org.wikipedia:id/search_src_text"]');
    }

    get searchResults() {
        return $$('//*[@resource-id="org.wikipedia:id/page_list_item_title"]');
    }

    get firstSearchResult() {
        return $('(//*[@resource-id="org.wikipedia:id/page_list_item_title"])[1]');
    }

    get searchSuggestions() {
        return $$('//*[@resource-id="org.wikipedia:id/page_list_item_container"]');
    }

    get noResultsMessage() {
        return $('//*[@text="No results found"]');
    }

    get clearSearchButton() {
        return $('//*[@resource-id="org.wikipedia:id/search_close_btn"]');
    }

    get backButton() {
        return $('~Navigate up');
    }

    get recentSearches() {
        return $('//*[@text="Recent searches"]');
    }

    get searchHistory() {
        return $$('//*[@resource-id="org.wikipedia:id/recent_search_text"]');
    }

    /**
     * Get search results count
     * @returns {Promise<number>} Number of search results
     */
    async getSearchResultsCount() {
        try {
            const results = await this.searchResults;
            return results.length;
        } catch (error) {
            return 0;
        }
    }

    /**
     * Get first search result title
     * @returns {Promise<string>} First search result title
     */
    async getFirstSearchResultTitle() {
        await this.waitForElement(this.firstSearchResult);
        return await this.getText(this.firstSearchResult);
    }

    /**
     * Click on first search result
     */
    async selectFirstSearchResult() {
        await this.waitForElement(this.firstSearchResult);
        await this.tap(this.firstSearchResult);
    }

    /**
     * Get all search result titles
     * @returns {Promise<string[]>} Array of search result titles
     */
    async getAllSearchResultTitles() {
        try {
            const results = await this.searchResults;
            const titles = [];
            
            for (let i = 0; i < Math.min(results.length, 5); i++) {
                const title = await results[i].getText();
                titles.push(title);
            }
            
            return titles;
        } catch (error) {
            return [];
        }
    }

    /**
     * Clear search input
     */
    async clearSearch() {
        try {
            await this.tap(this.clearSearchButton);
        } catch (error) {
            // If clear button not available, clear text manually
            await this.searchInput.clearValue();
        }
    }

    /**
     * Go back to previous screen
     */
    async goBack() {
        await this.tap(this.backButton);
    }

    /**
     * Check if search has results
     * @returns {Promise<boolean>} True if search has results
     */
    async hasSearchResults() {
        try {
            const resultsCount = await this.getSearchResultsCount();
            const noResults = await this.isDisplayed(this.noResultsMessage);
            return resultsCount > 0 && !noResults;
        } catch (error) {
            return false;
        }
    }

    /**
     * Perform new search from search page
     * @param {string} searchTerm - New search term
     */
    async searchFor(searchTerm) {
        await this.clearSearch();
        await driver.pause(500);
        await this.setText(this.searchInput, searchTerm);
        await driver.pressKeyCode(66); // Enter key
        await driver.pause(2000);
    }

    /**
     * Check if recent searches are displayed
     * @returns {Promise<boolean>} True if recent searches are shown
     */
    async hasRecentSearches() {
        return await this.isDisplayed(this.recentSearches);
    }

    /**
     * Get recent search history
     * @returns {Promise<string[]>} Array of recent search terms
     */
    async getRecentSearchHistory() {
        try {
            if (await this.hasRecentSearches()) {
                const history = await this.searchHistory;
                const searches = [];
                
                for (let i = 0; i < Math.min(history.length, 3); i++) {
                    const searchTerm = await history[i].getText();
                    searches.push(searchTerm);
                }
                
                return searches;
            }
            return [];
        } catch (error) {
            return [];
        }
    }
}

export default new WikipediaSearchPage();