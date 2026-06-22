import Link from "next/link";
import { getProducts } from "../../lib/products";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        All Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product: any) => (
          <Link
            href={`/products/${product.id}`}
            key={product.id}
          >
            <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
              <img
                src={
                  product.images?.[0]?.url_standard ||
                  "/placeholder.jpg"
                }
                alt={product.name}
                className="w-full h-64 object-contain"
              />

              <h2 className="font-semibold mt-4">
                {product.name}
              </h2>

              <p className="text-lg font-bold">
                ${product.price}
              </p>

              <p>SKU: {product.sku}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}