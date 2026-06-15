"use client";

import Link from "next/link";
import { LogIn, Menu, ShoppingCart, UserRound, X } from "lucide-react";
import { useMemo, useState } from "react";
import { useCartStore } from "@/stores/cartStore";
import { useAuthStore } from "@/stores/authStore";
import styles from "./Header.module.css";

const navItems = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const cartCount = useMemo(() => items.reduce((total, item) => total + item.quantity, 0), [items]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="صفحه اصلی فروشگاه">
          <span className={styles.logoMark}>لوگو</span>
          <span>فروشگاه</span>
        </Link>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="ناوبری اصلی">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link href="/cart" className={styles.iconButton} aria-label={`سبد خرید، ${cartCount} کالا`}>
            <ShoppingCart size={21} aria-hidden />
            {cartCount > 0 ? <span>{cartCount}</span> : null}
          </Link>

          {user ? (
            <button className={styles.accountButton} onClick={logout} aria-label="خروج از حساب کاربری">
              <UserRound size={18} aria-hidden />
              خروج
            </button>
          ) : (
            <Link href="/login" className={styles.accountButton}>
              <LogIn size={18} aria-hidden />
              ورود
            </Link>
          )}

          <button className={styles.menuButton} onClick={() => setOpen((value) => !value)} aria-label="باز کردن منو">
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
