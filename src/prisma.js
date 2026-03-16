const {PrismaClient} = require('@prisma/client');

/** @type {PrismaClient} */
const prisma = new PrismaClient();

module.exports = prisma;
