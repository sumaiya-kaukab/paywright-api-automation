
const { test, expect } = require('@playwright/test');

test('GET request should return 404 for a non-existent user', async ({ request }) => {
    const response = await request.get('/users/9999');

    expect(response.status()).toBe(404);
});
