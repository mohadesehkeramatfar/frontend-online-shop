# فروشگاه فارسی با Next.js

فرانت‌اند فروشگاه آنلاین فارسی، RTL و آماده اتصال به API جنگو.

## اجرا

```bash
npm install
npm run dev
```

سپس آدرس `http://localhost:3000` را باز کنید.

## اتصال آینده به Django

آدرس API در `.env.local` تنظیم می‌شود:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
```

لایه اتصال API در `src/services` قرار دارد:

- `apiClient.ts`: کلاینت fetch مشترک، مدیریت خطا و base URL
- `productService.ts`: دریافت محصولات
- `authService.ts`: ورود، OTP، ثبت‌نام و بازیابی رمز
- `orderService.ts`: آماده برای ثبت سفارش و پرداخت

فعلا این سرویس‌ها از داده mock استفاده می‌کنند. هنگام آماده شدن بک‌اند، بدنه متدها را با endpointهای Django REST Framework جایگزین کنید.
