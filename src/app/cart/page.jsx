import { ClientCart } from "@/components/cart/ClientCard";

export default function Cart() {
  return (
    <div className="min-h-screen bg-[#FAF7F5] py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-[#2C1810] mb-8">Your Cart</h1>
        <ClientCart />
      </div>
    </div>
  );
}
