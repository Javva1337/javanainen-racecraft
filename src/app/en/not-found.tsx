import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap section">
      <h1 className="display">404</h1>
      <p className="lead">Page not found.</p>
      <Link className="action" href="/en">
        Back home
      </Link>
    </section>
  );
}
