import { Button } from "@/components/ui/button";
import { Coffee, Bean, Armchair, ChevronRight, Star } from "lucide-react";
import Image from "next/image";
import bgImg from "../../../public/images/bg.jpg";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr,400px] lg:gap-12 xl:grid-cols-[1fr,450px]">
          <div className="flex flex-col items-start justify-center space-y-4">
            <div className="inline-flex rounded-lg bg-muted px-3 py-1 text-sm text-yellow-700">
              <Star className="mr-2 h-4 w-4 text-yellow-700" />
              Premium Coffee Experience
            </div>
            <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl lg:text-6xl lg:leading-[1.2]">
              Awaken Your Senses <br />
              <span className="text-yellow-800">in Mogadishu</span>
            </h1>
            <p className="max-w-[600px] text-muted-foreground text-sm sm:text-base">
              Savor the essence of our premium, hand-crafted coffee. Each cup is
              a blend of passion and quality, designed to elevate your senses
              and provide the perfect start to your day. Whether you are seeking
              a moment of tranquility or an energizing boost, our expertly
              brewed coffee promises an unforgettable experience with every sip.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link href="/menu" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto">
                  Explore Our Menu
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about" className="w-full sm:w-auto">
                <Button
                  variant="autline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative mt-8 lg:mt-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-primary/20 rounded-2xl" />
            <div className="relative p-4 sm:p-6">
              <div className=" overflow-hidden rounded-xl bg-white/10 backdrop-blur-sm shadow-lg">
                <Image
                  src={bgImg}
                  alt="Barista pouring latte art"
                  width={600}
                  height={450}
                  loading="lazy"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
                {[
                  { icon: Bean, label: "Premium Beans" },
                  { icon: Coffee, label: "Expert Baristas" },
                  { icon: Armchair, label: "Cozy Ambiance" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center p-2 bg-white/80 backdrop-blur-sm rounded-lg shadow-sm"
                  >
                    <item.icon className="h-4 w-4 sm:h-6 sm:w-6 text-primary mb-1" />
                    <span className="text-[10px] sm:text-xs font-medium text-center">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
