import { $ } from '@wdio/globals'
import Page from './page.js';

/**
 * sub page containing specific selectors and methods for a specific page
 */
class SecurePage extends Page {
    /**
     * define selectors using getter methods
     */
    get pageTitle () {
        return $('.title');
    }

    get inventoryContainer () {
        return $('#inventory_container');
    }
}

export default new SecurePage();
