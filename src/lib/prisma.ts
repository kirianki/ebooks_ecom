import { PrismaClient } from '@prisma/client/index.js'

const prismaClientSingleton = () => {
    return new PrismaClient({
        log: ['error']
    })
}

const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

export default prisma

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
