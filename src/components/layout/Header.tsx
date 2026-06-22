import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 p-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white">
            Store
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            My Store
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link href="/" className="transition hover:text-slate-900">
            Home
          </Link>
          <Link href="/products" className="transition hover:text-slate-900">
            Products
          </Link>
          <Link href="/categories" className="transition hover:text-slate-900">
            Categories
          </Link>
        </nav>

        <form action="/search" className="order-3 flex w-full max-w-md gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm sm:order-none">
          <input
            type="text"
            name="q"
            placeholder="Search products"
            className="w-full rounded-full border-none bg-transparent px-4 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Search
          </button>
        </form>

        <Link
          href="/cart"
          className="inline-flex items-center rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          🛒 Cart
        </Link>
      </div>
    </header>
  );
}