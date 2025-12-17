import Link from "next/link";
import ContactCard from "../Contact/ContactCard";
import SaveProduct from "../Save/SaveProduct";
import ShareProduct from "./ShareProduct";
import CustomerFooter from "./CustomerFooter";
import BottomNavBar from "./BottomNavBar";
import { profWord } from "@/app/functions/ProfWord";
import { Circle } from "react-feather";

export default function ViewProduct({ product, category, businessName }) {
  if (!product) {
    return (
      <>
        <div className="min-h-screen flex flex-col gap-1 items-center justify-center text-xl transition-colors duration-300">
          <p>Product not found</p>
          <p className="text-sm text-neutral-500">
            Please Confirm that you have the correct URL{" "}
          </p>
          <div className="flex flex-col gap-1 items-center min-w-20">
            {businessName && (
              <Link
                className="px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-[#3182CE] text-white w-full text-center"
                href={`/${businessName}`}
              >
                {profWord(businessName, "all")}
              </Link>
            )}
            {category && (
              <Link
                className="px-10 py-1 my-1 rounded-full font-bold text-sm transition-colors duration-300  bg-[#3182CE] text-white w-full text-center"
                href={`/${businessName}/${category}`}
              >
                {profWord(category)}
              </Link>
            )}
          </div>
        </div>
        <CustomerFooter />
        <BottomNavBar />
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen flex flex-col lg:flex-row p-1 sm:p-8 gap-6 bg-background transition-colors duration-300">
        <div className="lg:w-1/2 flex items-center justify-center bg-background rounded-lg shadow-lg overflow-hidden p-2 transition-colors duration-300">
          <img
            src={product?.imageURL}
            alt={"Image"}
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>

        <section className="lg:w-1/2 flex flex-col space-y-6 bg-background rounded-lg shadow-lg p-2 transition-colors duration-300">
          <div className="flex flex-col gap-2">
            {product.name && (
              <h1 className="text-md sm:text-2xl font-extrabold leading-tight">
                {product.name}
              </h1>
            )}
            {product.price && (
              <p className="text-sm font-bold text-neutral-300">
                Price: {product.price} FCFA
              </p>
            )}
          </div>
          {Array.isArray(product.description) &&
            product.description.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-bold text-md md:text-lg">Descriptions</h3>
                <ul className="list-none space-y-1">
                  {product.description.map((description, index) => (
                    <li
                      className="flex items-start gap-2 text-sm text-neutral-200 "
                      key={index}
                    >
                      <Circle size={20} className="flex-shrink-0" />
                      {profWord(description)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          <div className="flex-grow"></div>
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
          <div className="flex flex-col items-center gap-3 pt-4 border-t border-light dark:border-dark transition-colors duration-300">
            <div className="flex items-center justify-around w-full gap-4">
              <SaveProduct product={product} />
              <ShareProduct product={product} businessName={businessName} />
            </div>

            <ContactCard name product={product} businessName={businessName} />
          </div>
        </section>
      </div>
      <CustomerFooter />
      <BottomNavBar />
    </>
  );
}
