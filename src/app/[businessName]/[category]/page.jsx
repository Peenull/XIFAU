import ProductsMapper from "@/app/Components/Customer/ProductsMapper";
import { fetchProducts } from "@/app/functions/FetchProducts";
import NoProducts from "@/app/Components/Notification/NoProducts";
import CustomerHeader from "@/app/Components/Customer/CustomerHeader";
import CustomerFooter from "@/app/Components/Customer/CustomerFooter";
import BottomNavBar from "@/app/Components/Customer/BottomNavBar";

export default async function Category({ params }) {
  const { businessName, category } = await params;
  const initialProducts = await fetchProducts(businessName, category, null, 15);

  return (
    <>
      <CustomerHeader businessName={businessName} currentCategory={category} />
      <div className="min-h-screen">
        {initialProducts && initialProducts.length > 0 ? (
          <ProductsMapper
            initialProducts={initialProducts}
            category={category}
            businessName={businessName}
          />
        ) : (
          <NoProducts
            category={category}
            message={"Please check back later."}
          />
        )}
        <CustomerFooter />
      </div>
      <BottomNavBar />
    </>
  );
}
