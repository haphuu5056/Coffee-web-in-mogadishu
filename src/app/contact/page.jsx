import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata = {
  title: "Contact Us | MogCoffee",
  description: "Get in touch with MogCoffee. We'd love to hear from you!",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAF7F5]">
      <main className="flex-grow">
        <section className="py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl mb-8 ">
              Get in Touch
            </h1>
            <div className="grid gap-10 md:grid-cols-2">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
