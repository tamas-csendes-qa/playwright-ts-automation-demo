import { Page } from '@playwright/test';
import { User } from '../test-data/users/user.types';

export async function login(
    page: Page,
    user: User) {

    await page.goto('/');

    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Login' }).click();
}