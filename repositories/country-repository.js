const {PrismaClient} = require('../generated/prisma');
const prisma = new PrismaClient();

module.exports = {
    findAll: async function () {
        return await prisma.country.findMany();
    },
    findById: async function (id, includeCity = false) {
        return await prisma.country.findUnique({
            where: {id: id},
            // include: {cities: includeCity}
        });
    },
    save: async function (newData) {
        return await prisma.country.create({
            data: newData});
    },
    update: async function (newData) {
        return await prisma.country.update({
            where: {id: newData.id},
            data: newData});
    },
    deleteById: async function (id) {
        return await prisma.country.delete({
            where: {id: id}});
    }
}
