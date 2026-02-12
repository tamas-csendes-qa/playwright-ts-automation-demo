import { test, expect } from '@playwright/test';
import { login } from '../../helpers/login.helper';
import { users } from '../../test-data/users/users.data';

test('User can login with valid credentials', async ({ page }) => {
    await login(page, users.standardUser);

    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.header_secondary_container')).toContainText('Products');
});

test('Locked out user cannot login', async ({ page }) => {
    await login(page, users.lockedOutUser)
    
    await expect(page.getByText('locked out')).toBeVisible();
    await expect(page).not.toHaveURL(/inventory\.html$/);
});