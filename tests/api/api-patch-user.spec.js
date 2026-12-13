
const { test, expect } = require('@playwright/test');
const { patchUser } = require('../../utils/api-helper');

test('PATCH request should update selected user fields', async ({ request }) => {
    const response = await patchUser(request, 1, {
        name: 'Sumaiya Patched'
    });

    expect(response.status()).toBe(200);

    const user = await response.json();

    expect(user.name).toBe('Sumaiya Patched');
    expect(user.id).toBe(1);
});
