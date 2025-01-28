"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Toaster } from "../ui/toaster";


export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the email to your server
    console.log("Submitted email:", email);
    toast({
      title: "Subscribed!",
      description: "Thank you for subscribing to our newsletter.",
    });
    setEmail("");
  };

  if (!isClient) {
    return null; // or a loading placeholder
  }

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-5xl py-12 rounded-lg mx-auto bg-[#302b28] px-4">
        <div
 
          className="text-center"
        >
          <h2 className="text-3xl font-bold mb-4">Stay Brewed In</h2>
          <p className="mb-8">
            Subscribe to our newsletter for exclusive offers and coffee tips.
          </p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="max-w-xs w-full bg-white text-[#2C1810]"
            />
            <Button
              type="submit"
              className="bg-[#8B4513] hover:bg-[#A05C2B] text-white"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <Toaster />
    </section>
  );
}
