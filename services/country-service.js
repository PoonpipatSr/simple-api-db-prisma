const repo = require('../repositories/country-repository');

function validateBody(body) {
    if (!body || Object.keys(body).length === 0) {
        const err = new Error('Bad Request: empty body');
        err.status = 400;
        throw err;
    }
    const {country} = body;
    if (!country || typeof country !== 'string') {
        const err = new Error(
            'Bad Request: country is required');
        err.status = 400;
        throw err;
    }
}

module.exports = {
    getAll: async function () {
        const array = await repo.findAll();
        return array;
    }, add: async function (newData) {
        validateBody(newData);
        const created = await repo.save(newData);
        return created;
    },
    getById: async function (id, includeCities = false) {
        const uniqueOne = await repo.findById(id, includeCities);
        if (!uniqueOne) {
            const err = new Error(`Country not found for ID ${id}`);
            err.code = 'NOT_FOUND';
            err.status = 404;
            throw err;
        }
        return uniqueOne;
    },
    update: async function (id, updateData) {
        validateBody(updateData);
        updateData.id = id;
        const updated = await repo.update(updateData);
        return updated;
    },
    remove: async function (id) {
        const removed = await repo.deleteById(id);
        return removed;
    }
}
