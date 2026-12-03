class login {
    email() {
        return page.getByPlaceholder('Email')
    }

    async password_fill(test) {
        await page.getByPlaceholder('Password').fill(test)
    }

    async signInButton_click() {
        await page.getByRole('button', { name: 'Sign in' }).click()
    }
}

module.exports = login