import { bigcommerce } from "./bigcommerce";

export async function getProducts() {
  const response = await bigcommerce.get(
    "/catalog/products?include=images"
  );

  return response.data.data;
}

export async function getProduct(id: string) {
  console.log('[getProduct] id=', id);
  try {
    const response = await bigcommerce.get(
      `/catalog/products/${id}?include=images`
    );

    return response.data.data;
  } catch (err: any) {
    console.error('[getProduct] error', err?.response?.status, err?.response?.data || err?.message);
    throw err;
  }
}