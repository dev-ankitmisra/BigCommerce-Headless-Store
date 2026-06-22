import Link from "next/link";
import { searchProducts } from "../../lib/search";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || "";

  const products = query
    ? await searchProducts(query)
    : [];

  return (
    <div className="container mx-auto p-8">

      <h1 className="text-3xl font-bold mb-6">
        Search Results
      </h1>

      <p className="mb-6">
        {products.length} products found for "{query}"
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {products.map((product: any) => (
          <Link
            key={product.id}
            href={`/products/${product.id}`}
          >
            <div className="border rounded p-4">

              <img
                src={
                  product.images?.[0]?.url_standard ||
                  "/placeholder.jpg"
                }
                alt={product.name}
                className="w-full h-56 object-contain"
              />

              <h2 className="mt-4 font-semibold">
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