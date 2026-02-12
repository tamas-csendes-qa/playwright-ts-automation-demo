import { test, expect } from '@playwright/test';
import { users } from '../../test-data/users/users.data';
import { products } from '../../test-data/products/products.data';
import { checkoutData } from '../../test-data/checkout/checkout.data';
import { login } from '../../helpers/login.helper';
import { 
    addProductToCart,
    expectCartItemCount
} from '../../helpers/product.helper';
import {
    proceedToCheckout,
    completeCheckout,
    expectOrderConfirmation,
    openCart
} from '../../helpers/checkout.helper';

test('User can complete a purchase from login to order confirmation', async ({ page }) => {
    await login(page, users.standardUser);
        
    await addProductToCart(page, products.SauceLabsOnesie)
    await expectCartItemCount(page, 1);
    
    await openCart(page);
    await expect(page.getByText(products.SauceLabsOnesie.name)).toBeVisible();

    await proceedToCheckout(page);
    await completeCheckout(page, checkoutData.valid);

    await expectOrderConfirmation(page);
});