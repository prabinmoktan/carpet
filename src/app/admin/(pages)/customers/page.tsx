"use client";

import CustomerData from "./components/CustomerData";

const Page = () => {
  return (
    <>
      <section className="flex flex-col px-5 py-2 gap-y-4">
        <CustomerData />
      </section>
    </>
  );
};

export default Page;