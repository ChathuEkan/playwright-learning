import { Page } from "@playwright/test";

export class NavigationComponent {

    constructor(private readonly page: Page) {}

    async navigateToHome(): Promise<void> {
         await this.page.getByRole('link', { name: 'Home' }).click();
    }   

    async navigateToLogin(): Promise<void> {
        await this.page.getByRole('link', { name: 'Login' }).click();
    }

}