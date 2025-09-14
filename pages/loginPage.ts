import { Page, Locator } from "@playwright/test"

export default class LoginPage {
    readonly page: Page
    readonly emailEl: Locator
    readonly pwdEl: Locator
    readonly loginBtn: Locator

    constructor(page: Page) {
        this.page = page
        this.emailEl = this.page.getByPlaceholder('Email')
        this.pwdEl = this.page.getByPlaceholder('Password')
        this.loginBtn = this.page.getByRole('button', { name: 'Login' })

    }

    async loginUser(strUser: string, strPwd: string) {
        await this.emailEl.fill(strUser)
        await this.pwdEl.fill(strPwd)
        await this.loginBtn.click()
    }

}