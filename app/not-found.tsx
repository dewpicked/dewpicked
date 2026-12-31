import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame reading">
      <h1 className="text-4xl">Sidan hittades inte</h1>
      <Link className="text-link" href="/">Till startsidan</Link>
    </section>
  );
}
