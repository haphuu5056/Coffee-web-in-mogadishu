import Image from "next/image";
import { Button } from "@/components/ui/button";

export function MenuGrid({ displayedMenu, handleAddToCart }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayedMenu.map((item, index) => (
        <div
          key={index}
          
          className="bg-white rounded-2xl overflow-hidden shadow-sm"
        >
          <div>
          <Image
              src={item.image}
              alt={item.name}
              width={400}
              height={300}
              className="w-full h-48 md:h-52 object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className="p-4 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-[#2C1810] mb-2">
              {item.name}
            </h3>
            <p className="text-[#666] text-xs md:text-sm mb-4">
              {item.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-[#8B4513] bg-opacity-10 text-[#8B4513] text-xs rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-base md:text-lg font-bold text-[#2C1810]">
                ${item.price.toFixed(2)}
              </span>
              <Button
                onClick={() => handleAddToCart(item)}
                className="bg-[#8B4513] hover:bg-[#2C1810] text-white text-sm md:text-base"
              >
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
