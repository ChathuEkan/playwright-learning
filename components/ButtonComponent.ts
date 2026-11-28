import { Locator, expect } from '@playwright/test';


export class ButtonComponent {

    constructor(private readonly locator:Locator) {}

    async clickButton(): Promise<void> {
        await this.locator.click();
    }

    async expectButtonIsEnabled() : Promise<void> {     
        await expect(this.locator).toBeEnabled();
    }   
}