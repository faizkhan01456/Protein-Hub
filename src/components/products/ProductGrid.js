import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  if (!products.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] px-6 py-20 text-center">
        <h3 className="text-xl font-bold text-white">
          No products found
        </h3>

        <p className="mt-2 text-sm text-gray-600">
          Try another category or search term.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}