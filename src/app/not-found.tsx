import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container page">
      <div className="empty-state">
        <strong>صفحه مورد نظر پیدا نشد.</strong>
        <Link className="btn" href="/">
          بازگشت به خانه
        </Link>
      </div>
    </section>
  );
}
