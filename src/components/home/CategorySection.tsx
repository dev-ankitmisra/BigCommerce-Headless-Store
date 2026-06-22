import Link from "next/link";
import { getCategories } from "../../lib/categories";

export default async function CategorySection() {
  const categories =
    await getCategories();

  return (
    <section className="container mx-auto py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-3xl font-bold">Shop By Category</h2>
          <p className="mt-2 text-slate-600">
            Explore the top categories selected just for you.
          </p>
        </div>
        <Link
          href="/categories"
          className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50"
        >
          Browse all categories
        </Link>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-4">
        {categories.slice(0, 8).map((category: any) => (
          <Link
            key={category.id}
            href={`/categories/${category.id}`}
            className="group rounded-3xl border border-slate-200 bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-3xl transition group-hover:bg-slate-900 group-hover:text-white">
              📦
            </div>
            <h3 className="text-lg font-semibold text-slate-900">
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}