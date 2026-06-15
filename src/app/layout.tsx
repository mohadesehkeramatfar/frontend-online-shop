import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "./providers";

const iranYekan = localFont({
  src: "../assets/IRANYekanXVFaNumVF.woff2",
  variable: "--font-iran-yekan",
  display: "swap",
  weight: "100 900"
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "فروشگاه آنلاین فارسی | خرید آسان و سریع",
    template: "%s | فروشگاه آنلاین فارسی"
  },
  description: "فروشگاه آنلاین فارسی با طراحی مدرن، تجربه خرید ساده، سبد خرید و آماده اتصال به بک‌اند Django.",
  openGraph: {
    title: "فروشگاه آنلاین فارسی",
    description: "خرید آنلاین محصولات منتخب با رابط کاربری RTL، سریع و سئو شده.",
    locale: "fa_IR",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa-IR" dir="rtl" className={iranYekan.variable}>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
