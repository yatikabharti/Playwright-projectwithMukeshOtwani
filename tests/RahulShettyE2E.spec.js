import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/locatorspractice/');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('yatika');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('vfhgguy');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByText('* Incorrect username or')).toBeVisible();
  await page.getByRole('link', { name: 'Forgot your password?' }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).click();
  await page.getByRole('textbox', { name: 'Name', exact: true }).fill('yatika');
  await page.getByRole('textbox', { name: 'Email' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill('test@12345gmai.com');
  await page.getByRole('textbox', { name: 'Phone Number' }).click();
  await page.getByRole('textbox', { name: 'Phone Number' }).fill('9876543210');
  await page.getByRole('button', { name: 'Reset Login' }).click();
  await expect(page.getByText('Please use temporary password')).toBeVisible();
  await page.getByText('Please use temporary password').click();
  await page.getByRole('button', { name: 'Go to Login' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('yatika');
  await page.getByRole('textbox', { name: 'Password' }).fill('rahulshettyacademy');
  await page.getByRole('textbox', { name: 'Password' }).click();
   await page.getByRole('button', { name: 'Sign In' }).click();
  
});