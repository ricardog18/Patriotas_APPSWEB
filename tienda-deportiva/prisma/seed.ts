import { categories } from "./data/categories";
import { products } from "./data/products";
// Import from the custom generated client output (see prisma/schema.prisma -> generator output)
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

// Create a Postgres adapter instance using the DATABASE_URL from the environment.
// The adapter constructor accepts a pg Pool config or a connection string.
const pgAdapterInstance = new PrismaPg({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
});

const prisma = new PrismaClient({
    adapter: pgAdapterInstance,
    log: ['query'],
});

async function main() {
    console.info("Seeding database with categories and products...");
    try {
        // Seed categories first
        const categoriesResult = await prisma.category.createMany({
            data: categories,
            skipDuplicates: true,
        });
        console.info(`Categories inserted: ${categoriesResult.count}`);

        // Then products
        const productsResult = await prisma.product.createMany({
            data: products,
            skipDuplicates: true,
        });
        console.info(`Products inserted: ${productsResult.count}`);
    } catch (error) {
        console.error("Seed failed:", error);
        throw error;
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        await prisma.$disconnect();
        process.exit(1);
    });

