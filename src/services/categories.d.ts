export interface IProductCategories {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  websiteId: string;
  tenantId: string;
  children: IProductCategories[];
}

export interface IGetCategories {
  data: IProductCategories[];
  message: string;
}

export interface ICategoriesRes {
  name: string;
  slug: string;
  parentId: string;
  websiteId: string;
}

export interface ICategoriesP {
  name: string;
  slug: string;
  parentId?: string;
  websiteId: string;
}
