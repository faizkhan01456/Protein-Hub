import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "Guddu Food Supplement House | Firozabad",
  description:
    "Guddu Food Supplement House - Whey protein, mass gainers, creatine, pre-workout, vitamins and fitness supplements in Firozabad.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050505] text-white antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}