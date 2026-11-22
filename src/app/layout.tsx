import type { Metadata } from "next";
import HalftoneBackground from "@/components/HalftoneBackground";
import "./globals.css";

export const metadata: Metadata = {
  title: "bykent",
  description: "Personal portfolio of bykent",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <HalftoneBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
