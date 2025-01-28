import AboutUs from "@/components/home/AboutUs";
import FeaturedCoffee from "@/components/home/FeaturedCoffee";
import { Hero } from "@/components/home/Hero";
import LocationHours from "@/components/home/LocationHours";
import Newsletter from "@/components/home/Newsletter";
import Testimonials from "@/components/home/Testimonials";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedCoffee />
      <AboutUs />
      <WhyChooseUs/>
      <Testimonials />
      <Newsletter />
      <LocationHours />
    </>
  );
}
