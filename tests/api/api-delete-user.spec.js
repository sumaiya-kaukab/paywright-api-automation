
const { test, expect } = require('@playwright/test');
const { deleteUser } = require('../../utils/api-helper');

test('DELETE request should delete a user', async ({ request }) => {
    const response = await deleteUser(request, 1);

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result).toEqual({});
});
