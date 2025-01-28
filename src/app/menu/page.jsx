"use client";

import { useState, useMemo } from "react";
import { Coffee, GlassWater, CupSoda, Cake } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { HeroSection } from "@/components/menu/HeroSection";
import { SearchBar } from "@/components/menu/SearchBar";
import { CategoryButtons } from "@/components/menu/CategoryButtons";
import { MenuGrid } from "@/components/menu/MenuGrid";
import {
  coffeeMenu,
  teaMenu,
  nonCoffeeMenu,
  dessertMenu,
} from "../../../data/coffeeShopData";
import { useToast } from "@/hooks/use-toast";
import { Toaster } from "@/components/ui/toaster";

const categories = [
  { name: "Coffee", icon: Coffee, menu: coffeeMenu },
  { name: "Tea", icon: GlassWater, menu: teaMenu },
  { name: "Shake", icon: CupSoda, menu: nonCoffeeMenu },
  { name: "Desserts", icon: Cake, menu: dessertMenu },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("Coffee");
  const [searchQuery, setSearchQuery] = useState("");
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (item) => {
    addToCart({ ...item, id: `${activeCategory}-${item.name}`, quantity: 1 });
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  const filteredMenu = useMemo(() => {
    const allItems = categories.flatMap((category) => category.menu);
    return allItems.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        )
    );
  }, [searchQuery]);

  const displayedMenu = searchQuery
    ? filteredMenu
    : categories.find((cat) => cat.name === activeCategory).menu;

  return (
    <div className="min-h-screen bg-[#FAF7F5]">
      <HeroSection />
      <div className="container mx-auto px-4 py-8">
        <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        <CategoryButtons
          categories={categories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          setSearchQuery={setSearchQuery}
        />
        <MenuGrid
          displayedMenu={displayedMenu}
          handleAddToCart={handleAddToCart}
        />
      </div>
      <Toaster />
    </div>
  );
}
