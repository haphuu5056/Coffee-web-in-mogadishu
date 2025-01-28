import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

export function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <Card className="p-6 flex flex-col sm:flex-row items-center">
      <Image
        src={item.image}
        alt={item.name}
        width={150}
        height={150}
        className="rounded-md mb-4 sm:mb-0 sm:mr-6"
        style={{ height: "auto" }}
      />
      <div className="flex-grow text-center sm:text-left">
        <h3 className="text-xl font-semibold text-[#2C1810] mb-2">
          {item.name}
        </h3>
        <p className="text-[#666] text-sm mb-4">{item.description}</p>
        <div className="flex flex-col sm:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full border-[#8B4513]"
              onClick={() => onDecrease(item.id)}
              disabled={item.quantity === 1}
            >
              <Minus className="h-4 w-4 text-[#8B4513]" />
            </Button>
            <span className="text-lg font-semibold text-[#2C1810] w-8 text-center">
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full border-[#8B4513]"
              onClick={() => onIncrease(item.id)}
            >
              <Plus className="h-4 w-4 text-[#8B4513]" />
            </Button>
          </div>
          <div className="flex items-center space-x-4">
            <p className="text-lg font-semibold text-[#2C1810]">
              ${item.price * item.quantity}
            </p>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onRemove(item.id)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
