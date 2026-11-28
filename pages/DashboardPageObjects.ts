    import { BasePage } from './BasePage';
    import { Page, expect } from '@playwright/test';

    export class DashboardPageObjects extends BasePage {

        constructor(page: Page) {
            super(page);
        }

        async verifyDashboardIsDisplayed(): Promise<void> {
            await expect(this.page.getByRole('heading', { name: 'Logged In Successfully' })).toBeVisible();
        }

    }