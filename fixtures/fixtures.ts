import {test as base} from '@playwright/test'
import { loginPageObjects } from '../pages/loginPageObjects';
import { DashboardPageObjects } from '../pages/DashboardPageObjects';

type Fixtures = {

    loginPage: loginPageObjects;
    dashboardPage : DashboardPageObjects;
     
};

export const test = base.extend<Fixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new loginPageObjects(page);
        await use(loginPage);
    },
    dashboardPage: async ({ page }, use) => {
        const dashboardPage = new DashboardPageObjects(page);
        await use(dashboardPage);   
    }
});