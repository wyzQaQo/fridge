import en from "@/messages/en.json";

export type IndustryItem = (typeof en.industries.items)[number];

export const industries = en.industries.items;
