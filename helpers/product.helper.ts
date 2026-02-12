import { Page, expect } from '@playwright/test';
import { Product } from '../test-data/products/product.types';

export async function addProductToCart(
  page: Page,
  product: Product) {

const productCard = page.locator('.inventory_item')
  .filter({ hasText: product.name });

const addToCartButton = productCard.getByRole('button', { name: 'Add to cart' });
  
await addToCartButton.click();
}

export async function expectCartItemCount(
  page: Page,
  expectedCount: number) {

  const badge = page.locator('.shopping_cart_badge');

  if (expectedCount === 0) {
    await expect(badge).toBeHidden();
  } else {
    await expect(badge).toHaveText(expectedCount.toString());
  }
}