import CustomerHeader from "@/app/Components/Customer/CustomerHeader";
import BusinessHeroSection from "@/app/Components/Customer/BusinessHeroSection";
import ProductsMapper from "@/app/Components/Customer/ProductsMapper";
import { fetchProducts } from "@/app/functions/FetchProducts";
import NoProducts from "@/app/Components/Notification/NoProducts";
import CustomerFooter from "@/app/Components/Customer/CustomerFooter";
import BottomNavBar from "../Components/Customer/BottomNavBar";

const range = 15;

export default async function Home({ params }) {
  const { businessName } = await params;
  let initialProducts = [];
  try {
    initialProducts = await fetchProducts(businessName, "all", null, range);
  } catch (error) {
    console.error(error);
  }

  return (
    <>
      <CustomerHeader businessName={businessName} currentCategory={"all"} />
      <div className="min-h-screen">
        <BusinessHeroSection />
        {initialProducts && initialProducts.length > 0 ? (
          <ProductsMapper
            initialProducts={initialProducts}
            businessName={businessName}
            category="all"
          />
        ) : (
          <NoProducts category="all" message={"Please check back later."} />
        )}
      </div>
      <CustomerFooter />
      <BottomNavBar />
    </>
  );
}
