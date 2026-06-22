import Link from "next/link";
import { getProducts } from "../../lib/products";

export default async function FeaturedProducts() {
  const products =
    await getProducts();

  return (
    <section className="container mx-auto py-12">

      <h2 className="text-3xl font-bold mb-8">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {products.slice(0, 8).map(
          (product: any) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
            >
              <div className="border rounded p-4">

                <img
                  src={
                    product.images?.[0]
                      ?.url_standard
                  }
                  alt={product.name}
                  className="w-full h-52 object-contain"
                />

                <h3 className="mt-4">
                  {product.name}
                </h3>

                <p className="font-bold">
                  ${product.price}
                </p>

              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}