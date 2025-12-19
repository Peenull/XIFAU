import { fetchProduct } from "@/app/functions/FetchProduct";

import ViewProduct from "@/app/Components/Customer/ViewProduct";
import CustomerHeader from "@/app/Components/Customer/CustomerHeader";
import { profWord } from "@/app/functions/ProfWord";
import { fetchProducts } from "@/app/functions/FetchProducts";
import CustomerFooter from "@/app/Components/Customer/CustomerFooter";
import BottomNavBar from "@/app/Components/Customer/BottomNavBar";
import ProductsMapper from "@/app/Components/Customer/ProductsMapper";
import Link from "next/link";

const range = 15;

export async function generateMetadata({ params }) {
  const { businessName, productId } = await params;
  const product = await fetchProduct(businessName, productId);

  if (product) {
    return {
      title: `${profWord(product.name || "Product", "all")} - ${profWord(
        businessName,
        "all"
      )}`,
      description: product.description?.join(" "),
      icons: { icon: product.imageURL },
      openGraph: {
        title: product.name,
        description: product.description?.join(" "),
        images: [product.imageURL],
      },
    };
  }
}

export default async function Product({ params }) {
  const { businessName, category, productId } = await params;
  const product = await fetchProduct(businessName, productId);
  const initialProducts = await fetchProducts(
    businessName,
    category,
    null,
    range
  );

  return (
    <>
      <CustomerHeader currentCategory={category} businessName={businessName} />
      <ViewProduct
        product={product}
        category={category}
        businessName={businessName}
      />

      {initialProducts.length > 0 && (
        <>
          {" "}
          <div className="flex flex-col items-center gap-1.5">
            {category && (
              <Link
                className={`py-2 px-4 whitespace-nowrap flex items-center justify-center w-full mt-4 gap-2 font-semibold rounded-full bg-neutral-950 hover:bg-neutral-900`}
                href={`/${product.businessName}/${product.category}`}
              >
                {profWord(product.category)}
              </Link>
            )}
          </div>
          <ProductsMapper
            initialProducts={initialProducts}
            businessName={businessName}
            category={category}
          />
        </>
      )}
      <CustomerFooter />
      <BottomNavBar />
    </>
  );
}
