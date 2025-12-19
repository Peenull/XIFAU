"use client";
import React, { useState, useEffect, useContext, useReducer } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth, db } from "../../../../lib/firebase";
import { doc } from "firebase/firestore";
import { States } from "../../Components/General/Director";
import AddProductForm from "../../Components/Business/AddProductForm";
import BusinessProductsMapper from "../../Components/Business/BusinessProductsMapper";
import BusinessViewProduct from "../../Components/Business/BusinessViewProduct";
import PageLoading from "../../Components/Notification/PageLoading";
import { profWord } from "../../functions/ProfWord";
import EditProductForm from "../../Components/Business/EditProductForm";
import ShareSite from "../../Components/General/ShareSite";
import VisitBusinessSite from "../../Components/Business/VisitBusinessSite";
import { useParams, useRouter } from "next/navigation";
import { onSnapshot } from "firebase/firestore";
import { fetchProduct } from "@/app/functions/FetchProduct";
import BusinessSidebar from "@/app/Components/Business/BusinessSidebar";
import { fetchDashboardProducts } from "@/app/functions/FetchDashboardProducts";
import CategoriesMapper from "@/app/Components/Business/CategoriesMapper";
import BusinessProductSkeletons from "@/app/Components/Skeleton/BusinessProductSkeletons";
import Link from "next/link";
import VisitDashboard from "@/app/Components/Business/VisitDashboard";
import MainMetaDataProvider from "@/app/Components/Customer/MainMetaDataProvider";
import { waitMe } from "@/app/Components/General/WaitMe";
import BusinessFooter from "@/app/Components/Business/BusinessFooter";
import AddProductsForm from "@/app/Components/Business/AddProductsForm";
const initialState = {
  showAddProductForm: false,
  showAddProductsForm: false,
  isAddingCategory: false,
  showEditProductForm: false,
  editingProduct: null,
  isModalOpen: false,
  selectedProduct: null,
};

function dashboardReducer(state, action) {
  switch (action.type) {
    case "OPEN_ADD_PRODUCT_FORM":
      return { ...initialState, showAddProductForm: true };
    case "OPEN_ADD_PRODUCTS_FORM":
      return { ...initialState, showAddProductsForm: true };
      return;
    case "OPEN_EDIT_PRODUCT_FORM":
      return {
        ...initialState,
        showEditProductForm: true,
        editingProduct: action.payload,
      };
    case "OPEN_PRODUCT_MODAL":
      return {
        ...initialState,
        isModalOpen: true,
        selectedProduct: action.payload,
      };
    case "CLOSE_MODAL":
      return { ...initialState };
    case "TOGGLE_ADD_CATEGORY":
      return { ...state, isAddingCategory: !state.isAddingCategory };
    default:
      return state;
  }
}

const range = 10;

export default function DashboardPage() {
  const [user, loading] = useAuthState(auth);
  const [dashboardState, dispatch] = useReducer(dashboardReducer, initialState);
  const {
    showAddProductForm,
    showAddProductsForm,
    showEditProductForm,
    editingProduct,
    isModalOpen,
    selectedProduct,
  } = dashboardState;

  const [business, setBusiness] = useState(null);
  const [category, setCategory] = useState("all");
  const [products, setProducts] = useState({});
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [stop, setStop] = useState({});

  const { notify } = useContext(States);
  const router = useRouter();

  const params = useParams();
  const { businessName } = params;

  useEffect(() => {
    dispatch({ type: "CLOSE_MODAL" });
    if (!user || !business || !category || stop[category]) return;

    if (user.uid !== business.ownerId) {
      notify("You are not authorized for this page", false, 2000);
      router.push(`/${businessName}`);
      return;
    }

    if (products[category] && products[category].length > 0) {
      return;
    }

    setLoadingProducts(true);
    fetchDashboardProducts(business.businessName, category, null, range)
      .then((fetchedProducts) => {
        setProducts((prev) => ({ ...prev, ["all"]: fetchedProducts }));
        fetchedProducts.map((product) => {
          setProducts((prev) => ({
            ...prev,
            [product.category]: [...(prev[product.category] || []), product],
          }));
          if (fetchedProducts.length < range)
            setStop((prev) => ({ ...prev, [category]: true }));
        });
      })
      .finally(() => setLoadingProducts(false));
  }, [user, business, category]);

  // Handle business data
  useEffect(() => {
    if (!user) return;
    const businessReference = doc(db, `businesses/${businessName}`);
    const unsubscribe = onSnapshot(businessReference, (snapshot) => {
      setBusiness({ id: snapshot.id, ...snapshot.data() });
      return;
    });
    return () => unsubscribe();
  }, [user]);

  const handleProductAdded = async (product, multi = false) => {
    setFetching(true);
    window.scrollTo({ top: 0 });
    await waitMe(100);

    if (product) {
      const category = product.category;
      setProducts((prev) => ({
        ...prev,
        [category]: [product, ...(prev[category] || [])],
      }));
      if (category !== "all") {
        setProducts((prev) => ({
          ...prev,
          ["all"]: [product, ...(prev["all"] || [])],
        }));
      }
    } else {
      setFetching(false);
    }
    if (!multi) {
      dispatch({ type: "CLOSE_MODAL" });
    }
    setFetching(false);
  };

  const handleProductDeleted = (deletedProduct) => {
    let newProducts;
    const category = deletedProduct.category;
    const id = deletedProduct.id;
    if (products[category]) {
      newProducts = products[category].filter((product) => product.id !== id);
    }
    setProducts((prev) => ({
      ...prev,
      [category]: newProducts,
    }));

    if (category !== "all") {
      const newProducts = products["all"].filter(
        (product) => product.id !== id
      );
      setProducts((prev) => ({
        ...prev,
        ["all"]: newProducts,
      }));
    }
  };

  const openProductModal = (product) => {
    dispatch({ type: "OPEN_PRODUCT_MODAL", payload: product });
  };

  const handleEditProduct = (product) => {
    dispatch({ type: "OPEN_EDIT_PRODUCT_FORM", payload: product });
  };

  const changeCurrentCategory = (newCategory) => {
    setCategory(newCategory);
    localStorage.setItem(`${businessName}sc`, newCategory);
  };

  if (loading || !business) {
    return <PageLoading message={"Loading Business"} dashboard />;
  }

  return (
    <>
      <div>
        <MainMetaDataProvider currentBusinessData={business} />
        <div className="hidden md:block">
          <BusinessSidebar
            business={business}
            setCategory={setCategory}
            category={category}
            dispatch={dispatch}
          />
        </div>

        <div>
          <div className="min-h-screen bg-background text-foreground p-4 font-sans transition-colors duration-300 md:ml-64">
            <header className="mb-3 md:hidden border-b border-neutral-800 pb-2">
              {/* Logo + Business Name */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-3xl sm:text-4xl font-bold flex items-center gap-3">
                  {business?.logoURL && (
                    <img
                      src={business?.logoURL}
                      alt={`${business?.businessName} logo`}
                      className="w-12 h-12 rounded-full object-cover border shadow-md"
                    />
                  )}
                  {profWord(business?.businessName, "all")}
                </h1>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-4 mt-2">
                <VisitDashboard />
                <VisitBusinessSite businessName={business?.businessName} />
                <ShareSite business={business} />
              </div>
            </header>

            <section>
              <div className="flex flex-col items-center justify-between mb-4 sticky top-0 z-10 bg-black backdrop-blur-sm border-b py-1 border-b-neutral-800 gap-2 md:hidden">
                <CategoriesMapper
                  categories={business.categories}
                  currentCategory={category}
                  changeCurrentCategory={changeCurrentCategory}
                />
                <div className="w-full flex gap-2">
                  {" "}
                  <button
                    onClick={() => dispatch({ type: "OPEN_ADD_PRODUCTS_FORM" })}
                    className="py-2 px-6 rounded-full font-bold text-sm sm:text-lg bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer self-end shadow w-full"
                  >
                    Add Multiple
                  </button>{" "}
                  <button
                    onClick={() => dispatch({ type: "OPEN_ADD_PRODUCT_FORM" })}
                    className="py-2 px-6 rounded-full font-bold text-sm sm:text-lg bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer self-end shadow w-full"
                  >
                    Add One
                  </button>
                </div>
              </div>

              {loadingProducts ? (
                <BusinessProductSkeletons range={range} />
              ) : (
                <BusinessProductsMapper
                  products={products[category] || []}
                  setProducts={setProducts}
                  category={category}
                  businessName={businessName}
                  notify={notify}
                  onProductDeleted={handleProductDeleted}
                  onCardClick={openProductModal}
                  onClose={() => console.log("You deleted a Product...")}
                  handleEdit={handleEditProduct}
                  range={range}
                  fetching={fetching}
                  stop={stop}
                  setStop={setStop}
                />
              )}

              {showAddProductForm && (
                <AddProductForm
                  onClose={() => dispatch({ type: "CLOSE_MODAL" })}
                  onProductAdded={handleProductAdded}
                  business={business}
                />
              )}

              {showAddProductsForm && (
                <AddProductsForm
                  onClose={() => dispatch({ type: "CLOSE_MODAL" })}
                  onProductAdded={handleProductAdded}
                  business={business}
                />
              )}

              {showEditProductForm && editingProduct && (
                <EditProductForm
                  product={editingProduct}
                  businessName={business.businessName}
                  onClose={() => dispatch({ type: "CLOSE_MODAL" })}
                  onProductEdited={(product) => {
                    console.log(product);
                    handleProductDeleted(product);
                    handleProductAdded(product);
                  }}
                />
              )}
            </section>

            {isModalOpen && selectedProduct && (
              <BusinessViewProduct
                product={selectedProduct}
                onClose={() => dispatch({ type: "CLOSE_MODAL" })}
                notify={notify}
                category={category}
                handleEdit={handleEditProduct}
                onProductDeleted={handleProductDeleted}
                businessName={businessName}
              />
            )}
          </div>
          <BusinessFooter />
        </div>
      </div>
    </>
  );
}
