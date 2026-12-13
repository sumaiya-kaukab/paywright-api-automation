
const { test, expect } = require('@playwright/test');
const { createUser } = require('../../utils/api-helper');

test('POST request should create a new user', async ({ request }) => {
    const response = await createUser(request, {
        name: 'Sumaiya',
        username: 'sumaiya123',
        email: 'sumaiya@example.com'
    });

    expect(response.status()).toBe(201);

    const user = await response.json();

    expect(user.name).toBe('Sumaiya');
    expect(user.username).toBe('sumaiya123');
    expect(user.email).toBe('sumaiya@example.com');
    expect(user.id).toBeTruthy();
});
