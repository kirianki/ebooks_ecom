const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
    const admin = await prisma.user.upsert({
        where: { email: 'admin@ebooks.com' },
        update: {},
        create: {
            email: 'admin@ebooks.com',
            name: 'Admin User',
            password: 'adminpassword', // In production, use hashed passwords!
            role: 'ADMIN',
        },
    })
    console.log({ admin })
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
