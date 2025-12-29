import type { Product } from "../models/product.model";

// composables/useProduct.ts
export const useProduct = () => {
  const config = useRuntimeConfig();
  const baseURL = config.public.apiBase || "http://localhost:5000/api/v1";

  const getProducts = () => {
    return useFetch<Product[]>(`${baseURL}/products`);
  };

  const getProduct = (id: string) => {
    return useFetch<Product>(`${baseURL}/products/${id}`);
  };

  return {
    getProducts,
    getProduct,
  };
};
