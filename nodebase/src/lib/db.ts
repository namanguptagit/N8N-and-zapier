import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = global as unknown as { 
    prisma: PrismaClient 
};

const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
// In this files there is lot of extra code for handling connections in development mode with hot reloading etc.
// for prod
// we can simply export a single instance of PrismaClient
// const prisma =  new PrismaClient();
// export default prisma;
// Only the code above will be used in production environment.
