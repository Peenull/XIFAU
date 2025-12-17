import { fetchProduct } from "@/app/functions/FetchProduct";

import ViewProduct from "@/app/Components/Customer/ViewProduct";
import CustomerHeader from "@/app/Components/Customer/CustomerHeader";
import { profWord } from "@/app/functions/ProfWord";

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

  return (
    <>
      <CustomerHeader currentCategory={category} businessName={businessName} />
      <ViewProduct
        product={product}
        category={category}
        businessName={businessName}
      />
    </>
  );
}
