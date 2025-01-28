export default function OrderSummary({ cart, totalPrice }) {
  
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 md:p-6">
      <h2 className="text-lg md:text-xl font-semibold text-[#2C1810] mb-4">
        Order Summary
      </h2>
      {cart.map((item) => (
        <div key={item.id} className="flex justify-between items-center mb-2">
          <span className="text-sm md:text-base">
            {item.name} x {item.quantity}
          </span>
          <span className="text-sm md:text-base">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      ))}
      <div className="border-t mt-4 pt-4">
        <div className="flex justify-between items-center font-semibold">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
