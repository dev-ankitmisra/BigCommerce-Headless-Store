import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="overflow-hidden bg-slate-900 text-white">
      <div className="container mx-auto flex min-h-[420px] flex-col items-center justify-center gap-6 px-4 py-24 text-center sm:px-6">
        <span className="rounded-full bg-slate-800/80 px-4 py-2 text-sm uppercase tracking-[0.24em] text-slate-200">
          Discover curated collections
        </span>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">
          Shop the Best of BigCommerce Headless
        </h1>

        <p className="max-w-2xl text-lg text-slate-300">
          Browse popular categories, featured products, and fast checkout-ready shopping experiences.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg transition hover:bg-slate-100"
          >
            Browse products
          </Link>
          <Link
            href="/categories"
            className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            View categories
          </Link>
        </div>
      </div>
    </section>
  );
}