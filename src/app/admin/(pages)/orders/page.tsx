"use client";

import OrderData from "./components/OrderData";

const Page = () => {
  return (
    <>
      <section className="flex flex-col px-5 py-2 gap-y-4">
        <OrderData />
      </section>
    </>
  );
};

export default Page;