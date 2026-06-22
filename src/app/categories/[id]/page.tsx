import Link from "next/link";
import { getCategoryProducts } from "../../../lib/categories";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const products = await getCategoryProducts(id);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Category Products
      </h1>

      <div className="grid md:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
          >
            <div className="border rounded p-4">
              <img
                src={
                  product.images?.[0]?.url_standard
                }
                alt={product.name}
                className="w-full h-60 object-contain"
              />

              <h2 className="mt-3">
                {product.name}
              </h2>

              <p className="font-bold">
                ${product.price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}