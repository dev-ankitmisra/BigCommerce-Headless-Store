// import { bigcommerce } from "../../../lib/bigcommerce";

// export default async function ProductPage({
//   params,
// }: {
//   params: { id: string };
// }) {
//   const response = await bigcommerce.get(
//     `/catalog/products/${params.id}`
//   );

//   const product = response.data.data;

//   const response = await bigcommerce.get(
//   "/catalog/products?include=images"
// );
//   return (
//     <div>
//       <h1>{product.name}</h1>
//       <p>{product.description}</p>
//       <p>${product.price}</p>
//     </div>
//   );
// }


import { getProduct } from "../../../lib/products";

export default async function ProductPage({
  params,
}: {
  params: { id: string } | Promise<{ id: string }>;
}) {
  const { id } = (await params) as { id: string };

  let product: any = null;
  try {
    product = await getProduct(id);
  } catch (err: any) {
    return (
      <div className="container mx-auto p-8">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <p className="mt-4 text-red-600">{err?.message || 'Request failed'}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <div className="grid md:grid-cols-2 gap-10">

        <div>
          <img
            src={
              product.images?.[0]?.url_zoom ||
              product.images?.[0]?.url_standard
            }
            alt={product.name}
            className="w-full border rounded"
          />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <div className="text-3xl mt-4 font-bold">
            ${product.price}
          </div>

          <div className="mt-4">
            <strong>SKU:</strong> {product.sku}
          </div>

          <div>
            <strong>Brand ID:</strong>{" "}
            {product.brand_id}
          </div>

          <div>
            <strong>Inventory:</strong>{" "}
            {product.inventory_level}
          </div>

          <div>
            <strong>Weight:</strong>{" "}
            {product.weight}
          </div>

          <div className="mt-6">
            <button className="bg-black text-white px-6 py-3 rounded">
              Add To Cart
            </button>
          </div>

          <div
            className="mt-8"
            dangerouslySetInnerHTML={{
              __html: product.description,
            }}
          />
        </div>

      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">
          Product Gallery
        </h2>

        <div className="flex gap-4 flex-wrap">
          {product.images?.map((image: any) => (
            <img
              key={image.id}
              src={image.url_thumbnail}
              alt={product.name}
              className="w-24 h-24 border rounded"
            />
          ))}
        </div>
      </div>
    </div>
  );
}