export interface Root {
  status: number;
  message: string;
  data: category[];
}

interface ICategoryItem {
  id: string;
  name: string;
  slug: string;
  parentId: string;
  tenantId: string;
  children: Children[]|undefined;
}

interface Children {
  id: string;
  name: string;
  slug: string;
  parentId: string;
  tenantId: string;
  children?: Children[];
}

interface subChildren {
  id: string;
  name: string;
  slug: string;
  parentId: string;
  tenantId: string;
}