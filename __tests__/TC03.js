const { expect } = require('playwright/test');

Login = require('../pageObjects/login');

describe('Post', () => {

  const login = new Login()

  beforeAll(async () => {
    await page.goto('https://demo.realworld.show/login')
    page.setDefaultTimeout(5000)   // Playwright desiste em 5s e mostra o seletor
  })

  test('Sign In', async () => {
    const title = await page.title()
    expect(title).toBe('Conduit')

    // Enter credentials to sign in
    const email = await login.email()
    await email.fill('diogosantana917@gmail.com')
    await email.press('Tab')
    await login.password_fill('test123')
    await login.signInButton_click()

    await expect(page.getByText('Your Feed')).toBeVisible();
  })

  afterAll(async () => {
    await browser.close()
  })

})