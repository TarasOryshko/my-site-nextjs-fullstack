import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Користувачі
  const user1 = await prisma.user.create({
    data: {
      email: "john@example.com",
      name: "John Doe",
      password: "hashedpassword123", // Хешування додамо пізніше
    },
  });

  const user2 = await prisma.user.create({
    data: {
      email: "jane@example.com",
      name: "Jane Smith",
      password: "hashedpassword456",
    },
  });

  // Категорії
  const electronics = await prisma.category.create({
    data: { name: "Electronics" },
  });

  const clothing = await prisma.category.create({
    data: { name: "Clothing" },
  });

  // Продукти
  await prisma.product.createMany({
    data: [
      {
        name: "Smartphone",
        description: "Latest model with amazing features",
        price: 699.99,
        image: "images/smartphone.jpg", // Заміни на реальний шлях до зображення
        stock: 50,
        categoryId: electronics.id,
      },
      {
        name: "Laptop",
        description: "Lightweight and powerful",
        price: 1299.99,
        image: "images/laptop.jpg", // Заміни на реальний шлях до зображення
        stock: 30,
        categoryId: electronics.id,
      },
      {
        name: "T-Shirt",
        description: "100% cotton, comfortable fit",
        price: 19.99,
        image: "images/tshirt.jpg",
        stock: 100,
        categoryId: clothing.id,
      },
    ],
  });

  console.log("✅ Seed completed");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
