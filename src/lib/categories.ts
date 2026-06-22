import { bigcommerce } from "./bigcommerce";

export async function getCategories() {
  try {
    const response = await bigcommerce.get(
      `/catalog/categories`
    );

    return response.data.data;
  } catch (error: any) {
    console.error('[getCategories] Error:', error.message);
    throw error;
  }
}

export async function getCategoryProducts(
  categoryId: string
) {
  const response = await bigcommerce.get(
    `/catalog/products?categories:in=${categoryId}&include=images`
  );

  return response.data.data;
}