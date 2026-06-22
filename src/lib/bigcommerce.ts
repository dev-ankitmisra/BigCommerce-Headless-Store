import axios from "axios";

const storeHash = process.env.BIGCOMMERCE_STORE_HASH;
const token = process.env.BIGCOMMERCE_ACCESS_TOKEN;

export const bigcommerce = axios.create({
  baseURL: `https://api.bigcommerce.com/stores/${storeHash}/v3`,
  headers: {
    "X-Auth-Token": token,
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});