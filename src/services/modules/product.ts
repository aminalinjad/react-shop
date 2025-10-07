import api from "../config/api";
import type {Product} from "../../types/products.ts";

// گرفتن همه محصولات
export const getProducts = async (): Promise<Product[]> => {
    const res = await api.get<Product[]>("/products");
    return res.data;
};

export const getProduct = async (id: string | number): Promise<Product> => {
    const res = await api.get<Product>(`/products/${id}`);
    return res.data
}