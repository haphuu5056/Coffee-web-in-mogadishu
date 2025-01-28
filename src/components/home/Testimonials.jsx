import { Star } from "lucide-react";
import Image from "next/image";
import { testimonials } from "../../../data/coffeeShopData";

export default function Testimonials() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold  sm:text-4xl md:text-5xl">
            What Our {" "}
            <span className="relative whitespace-nowrap">
              <span className="relative text-yellow-800"> Clients Say</span>
              <span className="absolute left-0 top-full mt-1 h-1 w-full bg-primary"></span>
            </span>
          </h2>
          <p className="mt-6 text-muted-foreground md:text-lg">
            Hear from our satisfied customers
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 shadow-lg"
            >
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center">
                <Image
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  width={50}
                  height={50}
                  className="rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
