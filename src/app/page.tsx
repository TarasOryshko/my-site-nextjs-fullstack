import { prisma } from "@/lib/prisma";
import MainPage from "./pages/Main";

export default async function Home() {
  const products = await prisma.product.findMany({
    include: { category: true },
  });

  return <MainPage products={products} />;
}
