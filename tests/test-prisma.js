const {PrismaClient} = require('../generated/prisma');
const prisma = new PrismaClient();

async function main() {
    const customers = await prisma.customer.findMany(
        {
            where : {
                firstName: {contains: 'jo'}
            }
        }
    );
    console.log(customers);
}

main();

