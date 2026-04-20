import {
  mapLegacyBrand,
  mapLegacyCategory,
  mapLegacyOrder,
  mapLegacyProduct,
} from "@/lib/legacy-mappers";
import {
  getAllBrands as getAllBrandsRepo,
  getCategories as getCategoriesRepo,
} from "@/lib/repositories/content.repository";
import {
  getBrandByProductSlug,
  getDealProducts as getDealProductsRepo,
  getMyOrders as getMyOrdersRepo,
  getProductBySlug as getProductBySlugRepo,
  getProductsByBrandSlug as getProductsByBrandSlugRepo,
} from "@/lib/repositories/commerce.repository";

const getCategories = async (quantity?: number) => {
  try {
    const data = await getCategoriesRepo(quantity);
    return data.map(mapLegacyCategory);
  } catch (error) {
    console.log("Error fetching categories", error);
    return [];
  }
};

const getAllBrands = async () => {
  try {
    const data = await getAllBrandsRepo();
    return data.map(mapLegacyBrand);
  } catch (error) {
    console.log("Error fetching all brands:", error);
    return [];
  }
};

const getDealProducts = async () => {
  try {
    const data = await getDealProductsRepo();
    return data.map(mapLegacyProduct);
  } catch (error) {
    console.log("Error fetching deal Products:", error);
    return [];
  }
};

const getProductBySlug = async (slug: string) => {
  try {
    const product = await getProductBySlugRepo(slug);
    return product ? mapLegacyProduct(product) : null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};

const getBrand = async (slug: string) => {
  try {
    const brand = await getBrandByProductSlug(slug);
    if (!brand) return null;
    return [{ brandName: brand.title }];
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};

const getProductsByBrandSlug = async (slug: string) => {
  try {
    const data = await getProductsByBrandSlugRepo(slug);
    return data.map(mapLegacyProduct);
  } catch (error) {
    console.error("Error fetching products by brand slug:", error);
    return [];
  }
};

const getMyOrders = async (userId: string) => {
  try {
    const orders = await getMyOrdersRepo(userId);
    return orders.map(mapLegacyOrder);
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};

export {
  getCategories,
  getAllBrands,
  getDealProducts,
  getProductBySlug,
  getBrand,
  getProductsByBrandSlug,
  getMyOrders,
};
