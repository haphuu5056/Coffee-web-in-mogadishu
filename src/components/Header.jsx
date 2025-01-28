"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/button";
import { ShoppingCart, Blend, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { usePathname } from "next/navigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  const {cartItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center font-bold text-lg sm:text-xl lg:text-2xl"
          >
            <Blend className="h-5 w-5 text-primary mr-2" />
            <span className="hidden sm:inline">MogCoffee Co.</span>
            <span className="sm:hidden">MogCoffee</span>
          </Link>

          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-2 mr-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-3 py-2 rounded-md text-sm font-medium ${
                    pathname === item.href
                      ? "bg-[#8B4513] text-white"
                      : "text-gray-800 hover:bg-[#3D261C] hover:text-white"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Shopping Cart"
                className="bg-orange-100 rounded-xl relative"
              >
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-[#8B4513]" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#8B4513] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Menu"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <nav className="mt-4 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  pathname === item.href
                    ? "bg-[#8B4513] text-white"
                    : "text-gray-800 hover:bg-[#3D261C] hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
