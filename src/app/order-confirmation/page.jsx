"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function OrderConfirmationPage() {
  const router = useRouter();
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    const wasOrderPlaced = sessionStorage.getItem("orderPlaced");
    if (wasOrderPlaced) {
      setOrderPlaced(true);
      sessionStorage.removeItem("orderPlaced");
    } else {
      const timer = setTimeout(() => {
        router.push("/");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [router]);

  if (!orderPlaced) {
    return <div>Redirecting to home page...</div>;
  }

  return (
    <div className="min-h-screen bg-[#FAF7F5] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg transition-all duration-500 ease-in-out transform translate-y-0 opacity-100">
        <div>
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-green-100 transition-all duration-500 ease-in-out transform scale-100">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-[#2C1810]">
            Order Confirmed!
          </h2>
          <p className="mt-2 text-center text-sm text-[#666]">
            Thank you for your purchase. Your order has been successfully
            placed.
          </p>
        </div>
        {/* Rest of the component remains the same */}
        <div className="mt-8 space-y-6">
          <p className="text-center text-[#666]">
            An email confirmation has been sent to your email address.
          </p>
          <p className="text-center text-[#666]">
            Your order number is: <span className="font-semibold">#12345</span>
          </p>
          <Button
            asChild
            className="w-full bg-[#8B4513] hover:bg-[#2C1810] text-white"
          >
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
