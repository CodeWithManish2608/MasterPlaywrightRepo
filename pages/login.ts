import{Page}from '@playwright/test'

export class login{
    constructor(private page:Page){}

    async doLogin()
    {
    const url = 'https://automationpracticehubapp.netlify.app/'
    await this.page.goto(url)
    const username =  this.page.getByTestId('login-username')
    await username.fill('Admin')
    const password =  this.page.locator('#login-password')
    await password.fill('Hello@123')
    const signBtn = this.page.getByText('Sign In', {exact: true})
    await signBtn.click();
    }
}