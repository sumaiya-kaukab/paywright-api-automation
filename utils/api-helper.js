
async function getUsers(request) {
    return await request.get('/users');
}

async function getUserById(request, userId) {
    return await request.get(`/users/${userId}`);
}

async function createUser(request, userData) {
    return await request.post('/users', {
        data: userData
    });
}

async function updateUser(request, userId, userData) {
    return await request.put(`/users/${userId}`, {
        data: userData
    });
}

async function patchUser(request, userId, userData) {
    return await request.patch(`/users/${userId}`, {
        data: userData
    });
}

async function deleteUser(request, userId) {
    return await request.delete(`/users/${userId}`);
}

module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    patchUser,
    deleteUser
};
