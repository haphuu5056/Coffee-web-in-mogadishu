import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export function CartSummary({ total }) {
  return (
    <Card className="mt-8 p-6">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <p className="text-2xl font-bold text-[#2C1810] mb-4 sm:mb-0">
          Total: ${total.toFixed(2)}
        </p>
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row">
          <Link href="/menu">
            <Button
              variant="outline"
              className="border-[#8B4513] text-[#8B4513]"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Continue Shopping
            </Button>
          </Link>
          <Link href="/checkout">
            <Button className="bg-[#8B4513] hover:bg-[#2C1810] text-white">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
