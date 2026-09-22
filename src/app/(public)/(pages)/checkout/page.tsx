// // "use client";

// import React from "react";
// // import { useRouter } from "next/navigation";
// import { requireUser } from "@/app/admin/lib/requireUser";
// import CheckoutAuthgate from "./_components/CheckoutAuthgate";

// import CheckoutForm from "./_components/CheckoutForm";
// import CheckoutCart from "./_components/CheckoutCart";

// import Link from "next/link";
// import PaymentMethodSection from "./_components/PaymentMethodSection";
// import Button from "../../ui/Button/Button";

// const CheckoutPage = async () => {
//   // const router = useRouter();
//   const user = await requireUser();
//   console.log("user", user);

//   if (!user) return <CheckoutAuthgate />;

//   return (
//     <section className="min-h-screen bg-neutral-50 md:pt-16 pt-8 ">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
//         {/* LEFT SIDE - FORM */}
//         <div className="md:col-span-2 space-y-10">
//           {/* Header */}
//           <div>
//             <h1 className="text-3xl md:text-4xl font-semibold tracking-wide text-neutral-900">
//               Secure Checkout
//             </h1>
//             <div className="w-16 h-0.5 bg-amber-500 mt-3"></div>
//             <p className="text-neutral-500 mt-4 text-sm">
//               Complete your order with confidence.
//             </p>
//           </div>

//           {/* Contact Information */}

//           {/* Shipping Address */}
//           <div className="bg-white p-8 rounded-3xl border border-neutral-200 space-y-6 shadow-sm">
//             <h2 className="text-lg font-medium tracking-wide text-neutral-800">
//               Shipping Address
//             </h2>

//             <CheckoutForm />
            
//           </div>
//           <div className="mt-6 space-y-6 shadow-sm p-6 bg-white rounded-3xl border border-neutral-200">
        

//         <PaymentMethodSection />

//        <Button
//          title={"COMPLETE ORDER"}
//          variant={"primary"}
//          type="submit"
//          className="w-full  text-white py-4 rounded-2xl text-sm tracking-widest transition"
//        />
//      </div>
          
//         </div>

//         {/* RIGHT SIDE - ORDER SUMMARY */}
//         <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm h-fit sticky top-10 space-y-6">
//           <div className="flex justify-between items-center">
//             <h2 className="text-lg font-medium tracking-wide text-neutral-800">
//               In Your Cart
//             </h2>
//             <Link
//               href={"/cartpage"}
//               className="text-sm   text-muted-foreground hover:text-foreground transition-colors relative group cursor-pointer"
//             >
//               Edit
//               <span className="absolute bottom-0 text-gray-500 left-0 w-0 h-px bg-gray-500 group-hover:w-full transition-all duration-300" />
//             </Link>
//           </div>

//           {/* Example Product */}
//           <CheckoutCart />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default CheckoutPage;


import React from "react";
import Link from "next/link";
import { requireUser } from "@/app/admin/lib/requireUser";
import CheckoutAuthgate from "./_components/CheckoutAuthgate";
import CheckoutForm from "./_components/CheckoutForm";
import CheckoutCart from "./_components/CheckoutCart";
import PaymentMethodSection from "./_components/PaymentMethodSection";
import Button from "../../ui/Button/Button";

// Server Component — requireUser() reads cookies/headers server-side.
// Don't add "use client" here: async components aren't supported on the client,
// CheckoutForm / PaymentMethodSection / CheckoutCart / Button can each be
// client components internally if they need interactivity.
const CheckoutPage = async () => {
  const user = await requireUser();

  if (!user) return <CheckoutAuthgate />;

  return (
    <section className="min-h-screen bg-background pt-8 md:pt-16">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-3 md:px-6">
        {/* LEFT SIDE — FORM */}
        <div className="space-y-10 md:col-span-2">
          <div>
            <h1 className="font-serif text-3xl font-semibold tracking-wide text-foreground md:text-4xl">
              Secure Checkout
            </h1>
            <div className="mt-3 h-0.5 w-16 bg-primary" />
            <p className="mt-4 text-sm text-muted-foreground">
              Complete your order with confidence.
            </p>
          </div>

          <div className="space-y-6 rounded-3xl border border-border bg-card p-8 shadow-sm">
            <h2 className="font-serif text-lg font-medium tracking-wide text-foreground">
              Shipping Address
            </h2>
            <CheckoutForm />
          </div> 

          <div className="mt-6 space-y-6 rounded-3xl border border-border bg-card p-6 shadow-sm">
            <PaymentMethodSection />
            <Button
              title="COMPLETE ORDER"
              variant="primary"
              type="submit"
              className="w-full rounded-2xl py-4 text-sm tracking-widest transition"
            />
          </div>
        </div>

        {/* RIGHT SIDE — ORDER SUMMARY */}
        <div className="sticky top-10 h-fit space-y-6 rounded-3xl border border-border bg-card p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-medium tracking-wide text-foreground">
              In Your Cart
            </h2>
            <Link
              href="/cartpage"
              className="group relative text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              Edit
              <span className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>

          <CheckoutCart />
        </div>
      </div>
    </section>
  );
};

export default CheckoutPage;