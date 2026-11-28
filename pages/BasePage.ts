import { Page } from '@playwright/test';
import { NavigationComponent } from '../components/NavigationComponent';

export class BasePage {

    protected readonly navigation: NavigationComponent;

    constructor(protected readonly page: Page) {
        // Initialise navigation here
        this.navigation = new NavigationComponent(page);
    }
}           