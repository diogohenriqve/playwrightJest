describe('Post', () => {
    test('Sign In', async () => {
        await page.goto('https://demo.realworld.show/login')
        const title = await page.title()
        expect(title).toBe('Conduit')
      
        await page.fill('input[type = "email"]', 'diogosantana917@gmail.com')
		await page.press('input[type = "email"]', 'Tab')
		await page.fill('input[type = "password"]', 'test123')

        await page.click('form >> "Sign in"');
    })

        test('Sign In - 2', async () => {
        await page.goto('https://demo.realworld.show/login')
        const title = await page.title()
        expect(title).toBe('Conduit')
      
        await page.fill('input[type = "email"]', 'diogosantana917@gmail.com')
		await page.press('input[type = "email"]', 'Tab')
		await page.fill('input[type = "password"]', 'test123')

        await page.click('form >> "Sign in"');
    })
});