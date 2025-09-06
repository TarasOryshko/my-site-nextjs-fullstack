import { prisma } from "@/lib/prisma";
import ProductClient from "./ProductClient";

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({
    where: { id: params.id },
  });

  if (!product) {
    return <div>Product not found</div>;
  }

  return <ProductClient product={product} />;
}
