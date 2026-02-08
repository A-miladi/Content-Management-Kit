export const API_URL = {
  Auth: {
    SendOtp: "/auth/send-otp",
    VerifyOtp: "/auth/verify-otp",
    SignUp: "/auth/signup",
    sendOtpAdmin: "/auth/send-otp-admin",
  },
  User: {
    Users: "/users",
  },
  Sections: {
    Sections: "/sections",
  },
  templates: {
    Templates: "/templates",
  },
  Categories: {
    addCategories: "/categories",
    getCategories: "/categories/findAll",
    getCategoriesByTenantId: "/categories/findAllAsTenant",
    categoriesById: "/categories",
  },

  BusinessCategory: "/business-category",
  Websites: "/websites",
  CloneWebsite: "/websites/apply-template",
  UploadLogo: "media/upload/logo",

  product: {
    CreateProduct: "/products",
    FilterProduct: "/products/filter",
    product: "/products",
    DeleteProduct: "/products/delete",
  },
  ProductFeature: {
    AddFeature: "/product-feature",
    AddFeatureValue: "/product-feature/createValue",
    GetProductFeature: "/product-feature/feather",
    updateValue: "/product-feature/updateValue",
  },
  Media: {
    uploadLogo: "/media/upload/logo",
    uploadMedia: "media/upload/media",
    getMediaById: "/media",
    postProductMedia: "/media/select/product",
  },

  Pages: "page?websiteId=",
  CreatePage: "/page",
  Page: "/page",
  FindPageByPath: "/page/public/find-page-by-path",
};
