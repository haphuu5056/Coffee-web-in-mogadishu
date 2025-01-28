import Header from "@/components/Header";
import "./globals.css";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

//👇 Configure our font object
const openSans = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500",  "700"],
  display: "swap",
});


export const metadata = {
  title: "MogCoffee",
  description: "MogCoffee is a premium coffee shop in Mogadishu, Somalia",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/coffee-cup.png" type="image/png" />
      </head>
      <body className={openSans.className}>
        <CartProvider>
          <Header />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
