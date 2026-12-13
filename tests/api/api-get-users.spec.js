
const { test, expect } = require('@playwright/test');
const { getUsers } = require('../../utils/api-helper');

test('GET request should return a list of users', async ({ request }) => {
    const response = await getUsers(request);

    expect(response.status()).toBe(200);

    const users = await response.json();

    expect(users.length).toBeGreaterThan(0);
    expect(users[0]).toHaveProperty('id');
    expect(users[0]).toHaveProperty('name');
});
