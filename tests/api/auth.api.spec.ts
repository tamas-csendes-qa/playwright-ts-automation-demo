import { test, expect } from '@playwright/test';

test('Login fails with wrong credentials', async ({ request }) => {
  const response = await request.post(
    'https://dummyjson.com/auth/login',
    {
      data: {
        username: 'wrong',
        password: 'wrong'
      }
    }
  );

  expect(response.status()).toBe(400);

  const body = await response.json();
  expect(body.message).toBeDefined();
});