import { Locator, Page, expect } from '@playwright/test';
import { ButtonComponent } from '../components/ButtonComponent';
import { BasePage } from './BasePage';


export class loginPageObjects extends BasePage {


    private readonly loginButton : ButtonComponent;
    
    constructor(pwpage: Page) {
        super(pwpage);
       this.loginButton = new ButtonComponent(this.getLoginButton());
    }

    
    private getUsernameField(): Locator {
        return this.page.locator('input[name="username"]');
    }

    private getPasswordField(): Locator {
        return this.page.locator('input[name="password"]');
    }

    private getLoginButton(): Locator {
        return this.page.locator('button[id="submit"]');
    }
    
    async enterUsername(username: string): Promise<void> {
        await this.getUsernameField().fill(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.getPasswordField().fill(password);
    }

    async clickLoginButton(): Promise<void> {
        //await this.getLoginButton().click();
        await this.loginButton.clickButton();
    }

    async expectLoginButtonIsEnabled(): Promise<void> {
        await this.loginButton.expectButtonIsEnabled();
    }

    async navigateToHome(): Promise<void> {
        await this.navigation.navigateToHome();
    }
}