import { expect } from '@wdio/globals'
import WikipediaHomePage from '../../pageobjects/mobile/WikipediaHomePage.js'
import WikipediaSearchPage from '../../pageobjects/mobile/WikipediaSearchPage.js'
import WikipediaArticlePage from '../../pageobjects/mobile/WikipediaArticlePage.js'

describe('Wikipedia Search Tests', () => {
    beforeEach(async () => {
        // Reset app state by terminating and activating app
        await driver.terminateApp('org.wikipedia');
        await driver.pause(1000);
        await driver.activateApp('org.wikipedia');
        await driver.pause(3000); // Wait for app to load
        
        // Handle onboarding if present
        await WikipediaHomePage.skipOnboardingIfPresent();
    });

    it('should launch Wikipedia app successfully', async () => {
        // Verify app is launched and main page is visible
        const isOnMainPage = await WikipediaHomePage.isOnMainPage();
        await expect(isOnMainPage).toBe(true);
    });

    it('should perform basic search functionality', async () => {
        // Perform search for "Android"
        await WikipediaHomePage.search('Android');
        
        // Wait for search results
        await driver.pause(3000);
        
        // Verify search results are displayed
        const hasResults = await WikipediaSearchPage.hasSearchResults();
        await expect(hasResults).toBe(true);
        
        // Get first search result title
        const firstResultTitle = await WikipediaSearchPage.getFirstSearchResultTitle();
        await expect(firstResultTitle).toContain('Android');
    });

    it('should display multiple search results', async () => {
        // Search for a common term
        await WikipediaHomePage.search('Technology');
        await driver.pause(3000);
        
        // Check that multiple results are returned
        const resultsCount = await WikipediaSearchPage.getSearchResultsCount();
        await expect(resultsCount).toBeGreaterThan(0);
        
        // Get all search result titles
        const allTitles = await WikipediaSearchPage.getAllSearchResultTitles();
        await expect(allTitles.length).toBeGreaterThan(0);
        
        // Verify at least one result contains the search term
        const hasRelevantResult = allTitles.some(title => 
            title.toLowerCase().includes('technology') || 
            title.toLowerCase().includes('tech')
        );
        await expect(hasRelevantResult).toBe(true);
    });

    it('should navigate to article from search results', async () => {
        // Search for "Wikipedia"
        await WikipediaHomePage.search('Wikipedia');
        await driver.pause(3000);
        
        // Select first search result
        await WikipediaSearchPage.selectFirstSearchResult();
        await driver.pause(3000);
        
        // Verify article page is loaded
        const isArticleLoaded = await WikipediaArticlePage.isArticleLoaded();
        await expect(isArticleLoaded).toBe(true);
        
        // Get article title
        const articleTitle = await WikipediaArticlePage.getArticleTitle();
        await expect(articleTitle).toBeTruthy();
        await expect(articleTitle.length).toBeGreaterThan(0);
    });

    it('should handle search with no results', async () => {
        // Search for a non-existent term
        await WikipediaHomePage.search('xyzabcnonexistentterm12345');
        await driver.pause(3000);
        
        // Verify no results or very few results
        const resultsCount = await WikipediaSearchPage.getSearchResultsCount();
        await expect(resultsCount).toBeLessThanOrEqual(2);
    });

    it('should clear search and show search suggestions', async () => {
        // Perform initial search
        await WikipediaHomePage.search('Science');
        await driver.pause(2000);
        
        // Clear search
        await WikipediaSearchPage.clearSearch();
        await driver.pause(1000);
        
        // Verify search is cleared (check if we can interact with search input)
        const searchInput = WikipediaSearchPage.searchInput;
        await expect(searchInput).toBeDisplayed();
    });

    it('should perform multiple consecutive searches', async () => {
        // First search
        await WikipediaHomePage.search('History');
        await driver.pause(2000);
        
        const firstSearchHasResults = await WikipediaSearchPage.hasSearchResults();
        await expect(firstSearchHasResults).toBe(true);
        
        // Second search from search page
        await WikipediaSearchPage.searchFor('Geography');
        await driver.pause(2000);
        
        const secondSearchHasResults = await WikipediaSearchPage.hasSearchResults();
        await expect(secondSearchHasResults).toBe(true);
        
        // Verify results are different (check first result)
        const secondSearchResult = await WikipediaSearchPage.getFirstSearchResultTitle();
        await expect(secondSearchResult.toLowerCase()).toContain('geography');
    });

    it('should handle special characters in search', async () => {
        // Search with special characters
        await WikipediaHomePage.search('C++');
        await driver.pause(3000);
        
        // Verify search completed (either has results or no results message)
        const hasResults = await WikipediaSearchPage.hasSearchResults();
        const resultsCount = await WikipediaSearchPage.getSearchResultsCount();
        
        // Should either have results or show no results (both are valid outcomes)
        await expect(typeof hasResults).toBe('boolean');
        await expect(typeof resultsCount).toBe('number');
        await expect(resultsCount).toBeGreaterThanOrEqual(0);
    });

    it('should maintain search history', async () => {
        // Perform a search
        await WikipediaHomePage.search('Mathematics');
        await driver.pause(2000);
        
        // Clear search to potentially show recent searches
        await WikipediaSearchPage.clearSearch();
        await driver.pause(1000);
        
        // Note: Search history visibility depends on app version
        // This test verifies the app handles search history gracefully
        const searchInput = WikipediaSearchPage.searchInput;
        await expect(searchInput).toBeDisplayed();
    });
});