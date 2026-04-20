import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "NanoCUSAT | Advanced Nanomaterials Research Laboratory",
  description: "Official portal of the Physics Department Research Lab at Cochin University of Science and Technology (CUSAT), specializing in functional nanomaterials, energy, and environmental applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background font-sans text-slate-900">
        <Header />
        <main className="flex-grow bg-background">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
