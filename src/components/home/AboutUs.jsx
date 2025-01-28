import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import img from '../../../public/images/bg77.jpeg';

export default function AboutUs() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div
          >
            <h2 className="text-3xl font-bold text-[#2C1810] mb-4">
              Our Story
            </h2>
            <p className="text-[#5A3E36] mb-6">
              Rooted in the heart of Mogadishu, our coffee shop brings you the
              finest flavors from across Somalia. We re passionate about
              quality, sustainability, and creating a warm community space.
            </p>
            <Button asChild variant="outline">
              <Link href="/about">
                Read More
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
          <div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Image
              src={img}
              alt="Our Coffee Shop"
              width={600}
              height={400}
              className="rounded-lg shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
