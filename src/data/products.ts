import en from "@/messages/en.json";

export type ProductItem = (typeof en.products)[number];

export const products = en.products;
