import { Page, expect } from '@playwright/test';
import { CheckoutData } from '../test-data/checkout/checkout.types';

export async function openCart(page: Page) {
    await page.locator('.shopping_cart_link').click();
}

export async function proceedToCheckout(page: Page) {
    await page.getByRole('button', { name: 'Checkout' }).click();
}

export async function completeCheckout(
  page: Page,
  data: CheckoutData) {
            
    await page.getByPlaceholder('First name').fill(data.firstName);
    await page.getByPlaceholder('Last name').fill(data.lastName);
    await page.getByPlaceholder('Zip/Postal Code').fill(data.postalCode);

    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('button', { name: 'Finish' }).click();
}

export async function expectOrderConfirmation(page: Page) {
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
}