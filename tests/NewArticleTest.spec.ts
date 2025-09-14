import { test, expect } from '@playwright/test'
import HomePage from '../pages/homePage'
import LoginPage from '../pages/loginPage'
import CreateArticlePage from '../pages/createArticlePage'
import {articles} from '../testData/articles'

test.describe('Create New Article...', async () => {
    
// Declaring as global as we need the variables in other test also
    let homePageObj
    let loginPageObj
    let articlePageObj

    test.beforeEach(async ({ page }) => {
        await page.goto('/')
        homePageObj = new HomePage(page)
        await homePageObj.navigateToLogin()
        loginPageObj = new LoginPage(page)
        articlePageObj = new CreateArticlePage (page)

        await loginPageObj.loginUser('bijayendra10@gmail.com', 'conduit123')
        await page.waitForTimeout(3000)
        await expect(page.getByText('Bj')).toBeVisible()

    })

 
articles.forEach((item, index) => {
    test(`Create an article with ${item.title} title`, async ({ page }) => {
        console.log('Login into App...')
        homePageObj.createArticle()
        articlePageObj.addArticle(articles[index].title, articles[index].abtArticle, articles[index].articleDesc, articles[index].tag)
        // For single article to be published
        // articlePageObj.addArticle(articles[0].title, articles[0].abtArticle, articles[0].articleDesc, articles[0].tag)
        await page.waitForTimeout(3000)
    })
})
})