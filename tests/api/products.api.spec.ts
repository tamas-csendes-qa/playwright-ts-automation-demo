import { test, expect } from '@playwright/test';

const API_BASE_URL = 'https://dummyjson.com';

type Product = {
  id: number;
  title: string;
};

test('Product search returns only products matching the search term', async ({ request }) => {
  const searchTerm = 'Essence Mascara Lash Princess';

  const response = await request.get(`${API_BASE_URL}/products/search`, {
    params: { q: searchTerm },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  const products: Product[] = body.products;

  expect(products.length).toBeGreaterThan(0);

  for (const product of products) {
    expect(product.title).toContain(searchTerm);
  }
});

test('New product can be created with the given title', async ({ request }) => {
  const uniqueTitle = `Test Product ${Date.now()}`;

  const response = await request.post(`${API_BASE_URL}/products/add`, {
    data: { title: uniqueTitle },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  expect(body.title).toBe(uniqueTitle);
  expect(body.id).toBeDefined();
});
