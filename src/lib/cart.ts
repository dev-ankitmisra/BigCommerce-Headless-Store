import axios from "axios";

const storefrontApiToken =
  process.env.BIGCOMMERCE_STOREFRONT_TOKEN;

const storeHash =
  process.env.BIGCOMMERCE_STORE_HASH;

const api = axios.create({
  baseURL: `https://store-${storeHash}.mybigcommerce.com/api/storefront`,
  headers: {
    "X-Auth-Token": storefrontApiToken,
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

export async function createCart(
  productId: number
) {
  const response = await api.post("/carts", {
    lineItems: [
      {
        quantity: 1,
        productId,
      },
    ],
  });

  return response.data;
}

export async function getCart(
  cartId: string
) {
  const response = await api.get(
    `/carts/${cartId}`
  );

  return response.data;
}



export async function updateCartItem(
  cartId: string,
  itemId: string,
  quantity: number
) {
  const response = await api.put(
    `/carts/${cartId}/items/${itemId}`,
    {
      lineItem: {
        quantity,
      },
    }
  );

  return response.data;
}

export async function removeCartItem(
  cartId: string,
  itemId: string
) {
  const response = await api.delete(
    `/carts/${cartId}/items/${itemId}`
  );

  return response.data;
}