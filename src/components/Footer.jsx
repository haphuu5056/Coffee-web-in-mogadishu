import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Coffee,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-[#F5E6D3] py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center space-x-2">
            <Coffee size={32} className="text-[#8B4513]" />
            <span className="text-2xl font-bold">Mogadishu Coffee</span>
          </Link>
          <p className="text-sm text-[#D2B48C]">
            Discover the finest flavors from Somalia, where each coffee bean is
            handpicked for exceptional quality.
          </p>
          
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold">Quick Links</h4>
          <nav>
            <ul className="space-y-2">
              {[
                "Home",
                "Menu",
                "About Us",
                "Contact",
         
              ].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase().replace(" ", "-")}`}
                    className="text-sm hover:text-[#8B4513] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold">Stay Connected</h4>
          
          <p className="text-sm text-[#D2B48C]">Follow us on social media</p>
          
          <div className="flex space-x-4">
            {[
              { icon: Facebook, href: "https://www.facebook.com" },
              { icon: Twitter, href: "https://twitter.com" },
              { icon: Instagram, href: "https://www.instagram.com" },
            ].map(({ icon: Icon, href }) => (
              <Link
                key={href}
                href={href}
                className="hover:text-[#8B4513] transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={24} />
              </Link>
            ))}
            
          </div>
         
        </div>
        <div className="flex flex-col space-y-4">
          <h4 className="text-lg font-semibold">Join Our Coffee Club</h4>
          <p className="text-sm text-[#D2B48C]">
            Get exclusive offers and brewing tips
          </p>
          <form className="flex flex-col space-y-2">
            <Input
              type="email"
              placeholder="Your email address"
              className="bg-[#3D2B1F] border-[#8B4513] text-[#F5E6D3] placeholder-[#D2B48C]"
            />
            <Button
              type="submit"
              className="bg-[#8B4513] hover:bg-[#A0522D] text-[#F5E6D3]"
            >
              Subscribe
            </Button>
          </form>
          <p className="text-xs text-[#D2B48C]">
            By subscribing, you agree to our Privacy Policy
          </p>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-[#422c15] text-center text-sm text-[#D2B48C]">
        <p>
          &copy; {new Date().getFullYear()} Mogadishu Coffee. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
