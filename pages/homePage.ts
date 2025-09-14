import { Page, Locator } from '@playwright/test'

export default class HomePage {
    readonly page: Page
    readonly articleLink: Locator
    readonly homeLink: Locator
    readonly loginLink: Locator
    readonly globalFeed: Locator

    constructor(page: Page) {
        this.page = page
        this.articleLink = this.page.getByRole('link', { name: 'New Article' })
        this.homeLink = this.page.getByRole('link', { name: 'Home' })
        this.loginLink = this.page.getByRole('link', { name: 'Login' })
        this.globalFeed = this.page.getByRole('button', { name: 'Global Feed' })
    }

    async navigateToLogin() {
        await this.loginLink.click()
    }
    async navigateToHome() {
        await this.homeLink.click()
    }
   async createArticle() {
        await this.articleLink.click()
    }
   async navigateToGlobalFeed() {
        await this.globalFeed.click()
    }

}