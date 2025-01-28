"use client";

import { useCart } from "@/context/CartContext";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartContent() {
  const {
    cartItems,
    removeItemFromCart,
    cartTotal,
    increaseItemQuantity,
    decreaseItemQuantity,
  } = useCart();

  return (
    <div className="space-y-6">
      {cartItems.map((item) => (
        <CartItem
          key={item.id}
          item={item}
          onIncrease={increaseItemQuantity}
          onDecrease={decreaseItemQuantity}
          onRemove={removeItemFromCart}
        />
      ))}
      <CartSummary total={cartTotal()} />
    </div>
  );
}
