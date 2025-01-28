import { Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import Loading from "@/components/loading";

export default function checkoutPage() {
  return (
    <div className="min-h-screen bg-[#FAF7F5] py-8 md:py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#2C1810] mb-6 md:mb-8">
          Checkout
        </h1>
        <Suspense fallback={<Loading />}>
          <CheckoutForm />
        </Suspense>
      </div>
      <Toaster />
    </div>
  );
}
