export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="container mx-auto flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-semibold">My Store</h3>
          <p className="mt-2 text-sm text-slate-400">
            A modern headless storefront powered by BigCommerce.
          </p>
        </div>

        <p className="text-sm text-slate-500">
          © 2026 My Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}