import { Page, Locator } from "@playwright/test"

export default class CreateArticlePage {
    readonly page: Page
    readonly title: Locator
    readonly abtArticle: Locator
    readonly articleDesc: Locator
    readonly tag: Locator
    readonly pubBtn: Locator

    constructor(page: Page) {
        this.page = page
        this.title = this.page.getByPlaceholder('Article Title')
        this.abtArticle = this.page.locator("input[name='description']")
        this.articleDesc = this.page.getByPlaceholder('Write your article (in markdown)')
        this.tag = this.page.getByPlaceholder('Enter tags')
        this.pubBtn = this.page.getByText('Publish Article')
    }

    async addArticle(strtitle: string, strabt: string, strdesc: string, strtag: string) {
        await this.title.fill(strtitle, { timeout: 1000 })
        await this.abtArticle.fill(strabt, { timeout: 1000 })
        await this.articleDesc.fill(strdesc, { timeout: 1000 })
        await this.tag.fill(strtag, { timeout: 1000 })
        await this.pubBtn.click({ force: true })

    }
}