import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import img from "../../../public/images/bg77.jpeg";
export function Hero() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="grid lg:grid-cols-[1fr,450px] gap-10 items-start">
        <div className="space-y-6 md:space-y-8">
          <Badge className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            How It Started
          </Badge>
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold xl:leading-[3.8rem] ">
            Our <span className="text-yellow-800">Dream</span> is to Transform
            Coffee Culture in <span className="text-yellow-800">Mogadishu</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-[600px]">
            Founded with a vision to revolutionize the coffee experience in
            Mogadishu, MogCoffee began as a simple dream. Our passion for
            exceptional coffee and commitment to community has driven us to
            create more than just a café—we have built a cultural hub where
            innovation meets tradition, and where every cup tells a story of
            quality, sustainability, and connection.
          </p>
        </div>
        <div className="relative mt-8 lg:mt-0">
          <div className="relative h-[300px] md:h-[400px] overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-background rounded-2xl" />
            <Image
              src={img}
              alt="Our expert barista crafting coffee"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 450px"
            />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {[
              { stat: "3+", title: "Years in Operation" },
              { stat: "50+", title: "Coffee Varieties" },
              { stat: "10k+", title: "Happy Customers" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-2 bg-gray-50 shadow-md rounded-lg transition-all duration-300 hover:shadow-lg"
              >
                <p className="text-primary text-lg md:text-xl font-bold mb-1">
                  {item.stat}
                </p>
                <span className="text-xs md:text-sm font-medium text-center text-yellow-900">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
