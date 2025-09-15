var service = require('../services/country-service');

function error(req, error, message, statusCode) {
    return {
        error: error,
        statusCode: statusCode,
        message: message,
        path: req.originalUrl,
        timestamp: new Date().toLocaleString()
    };
}

function sendError(req, res, e) {
    let status = e.status || 500;
    if (e.code === 'P2002') {
        status = 400;
        e.code = 'BAD_REQUEST';
    } else if (e.code === 'P2025') {
        status = 404;
        e.code = 'NOT_FOUND';
    }
    const index = e.message.indexOf('(\n');
    let message = e.message;
    if (index > 0) {
        message = e.message.substring(index + 2);
    }
    res.status(status).json(error(req, e.code, message, status));
}

function validateId(req, res) {
    const idStr = (req.params.id || '').toString().trim();
    if (idStr === "") {
        return res.status(400).json(error(req, "Bad Request", "Bad Request: empty id", 400));
    }
    const id = Number(idStr);
    if (isNaN(id)) {
        return res.status(400).json(error(req, "Bad Request", "Bad Request: id must be a number", 400));
    }
    return id;
}

module.exports = {
    list: async function (req, res) {
        try {
            const countries = await service.getAll();
            res.json(countries);
        } catch (e) {
            sendError(req, res, e);
        }
    }, get: async function (req, res) {
        const id = validateId(req, res);
        try {
            const country = await service.getById(id);
            res.json(country);
        } catch (e) {
            sendError(req, res, e);
        }
    },
    create: async function (req, res) {
        try {
            const created = await service.add(req.body);
            res.status(201).json(created);
        } catch (e) {
            sendError(req, res, e);
        }
    }, update: async function (req, res) {
        const id = validateId(req, res);
        try {
            const updated = await service.update(id, req.body);
            res.json(updated);
        } catch (e) {
            sendError(req, res, e);
        }
    },
    remove: async function (req, res) {
        const id = validateId(req, res);
        try {
            await service.remove(id);
            res.status(204).send();
        } catch (e) {
            sendError(req, res, e);
        }
    }, getCities: async function (req, res) {
        const id = validateId(req, res);
        try {
            const country = await service.getById(id, true);
            res.json(country.cities);
        } catch (e) {
            sendError(req, res, e);
        }
    }
}