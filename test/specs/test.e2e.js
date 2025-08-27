import { expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import InventoryPage from '../pageobjects/inventory.page.js'

describe('SauceDemo Login Application', () => {
    it('should login with valid credentials', async () => {
        await LoginPage.open()

        await LoginPage.login('standard_user', 'secret_sauce')
        await expect(InventoryPage.pageTitle).toBeExisting()
        await expect(InventoryPage.pageTitle).toHaveText('Products')
    })

    it('should show error with invalid credentials', async () => {
        await LoginPage.open()

        await LoginPage.login('invalid_user', 'wrong_password')
        await expect(LoginPage.errorMessage).toBeExisting()
        await expect(LoginPage.errorMessage).toHaveText(
            expect.stringContaining('Username and password do not match'))
    })
})

