import { bigcommerce } from "./bigcommerce";

export async function searchProducts(searchTerm: string) {
  const response = await bigcommerce.get(
    `/catalog/products?keyword=${encodeURIComponent(
      searchTerm
    )}&include=images`
  );

  return response.data.data;
}