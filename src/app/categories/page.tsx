import Link from "next/link";
import { getCategories } from "../../lib/categories";

export default async function CategoriesPage() {
  const categories = await getCategories();

  const colors = ["bg-blue-100", "bg-green-100", "bg-purple-100", "bg-yellow-100", "bg-pink-100", "bg-indigo-100"];

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Categories
      </h1>

      <div className="grid md:grid-cols-4 gap-4">
        {categories.map((category: any, index: number) => (
          <Link
            key={category.id}
            href={`/categories/${category.id}`}
          >
            <div className={`border rounded p-4 hover:shadow-lg cursor-pointer transition ${colors[index % colors.length]}`}>
              <div className="w-full h-48 rounded mb-4 flex items-center justify-center bg-white/50">
                <span className="text-4xl">📦</span>
              </div>
              <h2 className="font-semibold text-lg">{category.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}