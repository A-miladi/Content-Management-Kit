import { IProductCategories } from "@/services/categories";

export interface LabelValuePair {
  label: string;
  value: string;
}

export const CategoryParsDate = (
  data?: IProductCategories[]
): LabelValuePair[] => {
  if (!data) return [];
  return data.reduce<LabelValuePair[]>((acc, item) => {
    acc.push({ label: item.name, value: item.id });
    if (item.children?.length > 0) {
      acc.push(...CategoryParsDate(item.children));
    }
    return acc;
  }, []);
};
