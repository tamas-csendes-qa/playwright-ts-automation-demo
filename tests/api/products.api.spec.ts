import { test, expect } from '@playwright/test';

test('Search returns product with expected title', async ({ request }) => {
  const searchTerm = 'Essence Mascara Lash Princess';

  const response = await request.get(
    `https://dummyjson.com/products/search?q=${searchTerm}`
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  for (const product of body.products) {
    expect(product.title).toContain(searchTerm);
  }

  expect(body.products.some((p: { title: string }) =>
    p.title.includes(searchTerm)
  )).toBeTruthy();

  const foundProduct = body.products.find(
    (p: any) => p.title.includes(searchTerm)
  );

  expect(foundProduct).toBeDefined();
});

test('Create product', async ({ request }) => {
  
  const uniqueTitle = `Test Product ${Date.now()}`
  const response = await request.post(
    'https://dummyjson.com/products/add',
    {
      data: {
        title: uniqueTitle
      }
    }
  );

  expect(response.status()).toBe(201);

  const body = await response.json();

  expect(body.title).toBe(uniqueTitle);
});