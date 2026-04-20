import { CommonHero } from "@/components/common";
import { ProductsListing } from "@/components/products";
import { CMS_URL } from "@/config";
import { Product } from "@/types";

async function getProducts(): Promise<Product[]> {
  const url = `${CMS_URL}/items/products?filter[status][_eq]=published&sort=sort&fields=id,productName,category,description,productImage,productLogo,externalURL,type,patnerWebsite`;
  const res = await fetch(url, { cache: "no-cache" });
  const { data } = await res.json();
  return data;
}

export default async function Products() {
  const products = await getProducts();
  return (
    <>
      <CommonHero title="Our Products" />
      <ProductsListing products={products} />
    </>
  );
}