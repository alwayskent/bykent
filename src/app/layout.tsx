import type { Metadata } from "next";
import HalftoneBackground from "@/components/HalftoneBackground";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "bykent",
  description: "Personal portfolio of bykent",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        {/* Client provider in a Server layout: only serializable `children`
            cross the boundary, so the page below stays a Server Component
            unless it opts into being a client itself. */}
        <LanguageProvider>
          <HalftoneBackground />
          <Navbar />
          {/* pt-20 clears the fixed navbar (~53px tall) so content isn't covered */}
          <div className="relative z-10 pt-20">{children}</div>
        </LanguageProvider>
      </body>
    </html>
  );
}
