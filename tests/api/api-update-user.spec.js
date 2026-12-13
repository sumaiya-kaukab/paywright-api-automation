
const { test, expect } = require('@playwright/test');
const { updateUser } = require('../../utils/api-helper');

test('PUT request should update an existing user', async ({ request }) => {
    const response = await updateUser(request, 1, {
        id: 1,
        name: 'Sumaiya Updated',
        username: 'sumaiya_updated',
        email: 'sumaiya.updated@example.com'
    });

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.id).toBe(1);
    expect(user.name).toBe('Sumaiya Updated');
    expect(user.username).toBe('sumaiya_updated');
    expect(user.email).toBe('sumaiya.updated@example.com');
});
