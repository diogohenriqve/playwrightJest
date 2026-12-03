describe('Post', () => {
	beforeAll(async () => {
        await page.goto('https://demo.realworld.show/login')
        await console.log("before all");
	})
	test('Sign In', async () => {      
        const title = await page.title()
        expect(title).toBe('Conduit')
      
        await page.fill('input[type = "email"]', 'diogosantana917@gmail.com')
		await page.press('input[type = "email"]', 'Tab')
		await page.fill('input[type = "password"]', 'test123')

        await page.click('form >> "Sign in"');
    })
	afterAll(async () => {
		await browser.close()
        await console.log("after all");
	})
})