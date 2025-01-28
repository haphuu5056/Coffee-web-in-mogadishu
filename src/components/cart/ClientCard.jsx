"use client";
import { useCart } from "@/context/CartContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CartContent } from "./CartContent";

export function ClientCart() {
  const { cartItems } = useCart();
  const isEmpty = cartItems.length === 0;

  if (isEmpty) {
    return (
      <Card className="p-8 text-center">
        <p className="text-xl text-[#4A3933] mb-6">Your cart is empty</p>
        <Link href="/menu">
          <Button className="bg-[#8B4513] hover:bg-[#2C1810] text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
          </Button>
        </Link>
      </Card>
    );
  }

  return <CartContent />;
}
