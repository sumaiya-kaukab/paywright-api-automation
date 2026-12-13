
const { test, expect } = require('@playwright/test');
const { getUserById } = require('../../utils/api-helper');

test('GET request should return a single user', async ({ request }) => {
    const response = await getUserById(request, 1);

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user.name).toBe('Leanne Graham');
    expect(user.email).toContain('@');
});
