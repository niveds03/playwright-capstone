import { test, expect } from '@playwright/test';

test.describe('API Tests', () => {
  test('GET users returns 200 and 10 users', async ({ request }) => {
    const response = await request.get(
      'https://jsonplaceholder.typicode.com/users'
    );
    expect(response.status()).toBe(200);
    const users = await response.json();
    expect(users).toHaveLength(10);
  });
});
