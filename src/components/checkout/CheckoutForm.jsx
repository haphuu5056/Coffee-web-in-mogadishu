"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import dynamic from "next/dynamic";
import { toast } from "@/hooks/use-toast";

const ShippingForm = dynamic(
  () => import("@/components/checkout/ShippingForm"),
  { ssr: false }
);

const PaymentForm = dynamic(() => import("@/components/checkout/PaymentForm"), {
  ssr: false,
});

const OrderSummary = dynamic(
  () => import("@/components/checkout/OrderSummary"),
  { ssr: false }
);

export default function CheckoutForm() {
  // Move all client-side logic here
  const router = useRouter();
  const { cartItems, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    paymentMethod: "credit-card",
  });

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      sessionStorage.setItem("orderPlaced", "true");
      toast({
        title: "Order placed successfully!",
        description: "Thank you for your purchase.",
      });
      router.push("/order-confirmation");
    }, 2000);
  };

  const totalPrice = cartItems.reduce(
    (total, { price, quantity }) => total + price * quantity,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
      <div>
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-lg shadow-sm p-4 md:p-6"
        >
          <ShippingForm
            formData={formData}
            handleInputChange={handleInputChange}
          />
          <PaymentForm
            formData={formData}
            handleInputChange={handleInputChange}
            setFormData={setFormData}
            isProcessing={isProcessing}
            totalPrice={totalPrice}
          />
        </form>
      </div>

      <div>
        <OrderSummary cart={cartItems} totalPrice={totalPrice} />
      </div>
    </div>
  );
}
