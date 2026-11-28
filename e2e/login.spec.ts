import { expect } from '@playwright/test';
import { test} from '../fixtures/fixtures';
import {invalidUser, validUser} from '../testData/loginData'

test.beforeEach(async ({page})=>{
  await page.goto('/practice-test-login/');
  
});

test('Verify login page',async({ loginPage,dashboardPage})=>{
await loginPage.enterUsername(validUser.username);
await loginPage.enterPassword(validUser.password);
await loginPage.clickLoginButton();
await dashboardPage.verifyDashboardIsDisplayed();
});

test('Verify invalid password', async ({ loginPage, page})=>{
  await loginPage.enterUsername(validUser.username);  
  await loginPage.enterPassword(invalidUser.password);
  await loginPage.clickLoginButton();
  await expect(page.getByText('Your password is invalid!').first()).toBeVisible();
  await expect(page).toHaveURL('/practice-test-login/');
});

test('Verify login button is enabled', async ({ loginPage })=>{ 
  await loginPage.expectLoginButtonIsEnabled();
});



