import Image from "next/image";
import { Button } from "@/components/ui/button";
import { coffeeOffers } from "../../../data/coffeeShopData";
import Link from "next/link";
export default function FeaturedCoffee() {
  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <header className="text-center mb-12">
          <h2 className="text-3xl font-semibold sm:text-4xl md:text-5xl">
            Today&apos;s <span className="text-yellow-800">Specials</span>
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Handcrafted with love, served fresh daily
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {coffeeOffers.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-md overflow-hidden transition-transform hover:scale-[1.02]"
            >
              <div className="relative h-48">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-yellow-800 text-white px-3 py-1 rounded-full text-sm">
                  {item.price}
                </div>
              </div>
              <div className="p-6">
                <span className="text-sm text-yellow-800">{item.category}</span>
                <h3 className="text-xl font-medium mt-2 mb-3">{item.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {item.description}
                </p>
                <Link href="/menu">
                  <Button className="w-full">Order Now</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
