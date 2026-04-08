import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: {
    template: "%s | Aemeath's Little Cofffee Shop",
    default: "Aemeath's Little Coffee Shop",
  },
  description:
    "Aemeath's Little Coffee Shop is an online store that sells high-quality coffee beans and brewing equipment. We offer a wide variety of coffees, including single-origin and blend options. Our products are sourced from trusted suppliers and are guaranteed to be fresh and delicious.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="font-poppins antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
