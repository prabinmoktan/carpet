"use client";

import ProductData from "./components/ProductData";
import AddProductButton from "@/app/components/AddProductButton/AddProductButton";

const Page = () => {
  

  return (
    <>
      <section className="flex flex-col px-5 py-2 gap-y-4">
       
        <AddProductButton/>
        <ProductData/>
      </section>
    </>
  );
};

export default Page;


