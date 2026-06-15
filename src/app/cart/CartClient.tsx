"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatToman } from "@/lib/formatters";
import { useCartStore } from "@/stores/cartStore";
import styles from "./cart.module.css";

export function CartClient() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <section className="container page" aria-labelledby="cart-title">
      <header className="page-header">
        <h1 id="cart-title">سبد خرید</h1>
        <p>تعداد کالاها را تنظیم کنید و برای ثبت آدرس وارد مرحله پرداخت شوید.</p>
      </header>

      {!items.length ? (
        <div className="empty-state">
          <strong>سبد خرید شما خالی است.</strong>
          <Link className="btn" href="/products">
            مشاهده محصولات
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map((item) => (
              <article key={item.product.id} className={styles.item}>
                <div className={styles.imageWrap}>
                  <Image src={item.product.image} alt={item.product.title} fill sizes="96px" />
                </div>
                <div>
                  <h2>{item.product.title}</h2>
                  <p>{item.product.description}</p>
                  <strong>{formatToman(item.product.price)}</strong>
                </div>
                <div className={styles.controls} aria-label={`تعداد ${item.product.title}`}>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} aria-label="افزایش تعداد">
                    <Plus size={16} aria-hidden />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} aria-label="کاهش تعداد">
                    <Minus size={16} aria-hidden />
                  </button>
                </div>
                <button className={styles.remove} onClick={() => removeItem(item.product.id)} aria-label="حذف محصول">
                  <Trash2 size={18} aria-hidden />
                </button>
              </article>
            ))}
          </div>

          <aside className={styles.summary} aria-label="خلاصه سفارش">
            <h2>خلاصه سفارش</h2>
            <div>
              <span>مبلغ کل</span>
              <strong>{formatToman(total)}</strong>
            </div>
            <Link className="btn" href="/checkout">
              ادامه خرید
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
