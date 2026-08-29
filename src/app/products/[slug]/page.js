import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";

import { products, getProductBySlug } from "@/data/products";
import {
  STORE,
  getMapsLink,
  getWhatsAppLink,
} from "@/lib/constants";

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | Guddu Food Supplement House",
    };
  }

  return {
    title: `${product.name} | Guddu Food Supplement House`,
    description: product.description,
  };
}

export default async function ProductDetailsPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] px-5 text-center text-white">

        <div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-white/10 bg-white/5">
            <ShoppingBag className="text-gray-500" />
          </div>

          <h1 className="mt-6 text-4xl font-black">
            Product Not Found
          </h1>

          <p className="mt-3 text-sm text-gray-600">
            The product you are looking for does not exist.
          </p>

          <Link
            href="/products"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-xs font-bold text-white hover:bg-red-500"
          >
            <ArrowLeft size={15} />
            Back to Products
          </Link>
        </div>

      </main>
    );
  }

  const message = `Hello Guddu Food Supplement House, I am interested in ${product.name}. Please share latest price, pack sizes and availability.`;

  const relatedProducts = products
    .filter(
      (item) =>
        item.slug !== product.slug &&
        item.category === product.category
    )
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#050505] text-white">

      {/* Breadcrumb */}
      <div className="border-b border-white/10 bg-[#080808]">

        <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">

          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600">

            <Link href="/" className="hover:text-white">
              Home
            </Link>

            <span>/</span>

            <Link href="/products" className="hover:text-white">
              Products
            </Link>

            <span>/</span>

            <span className="text-gray-400">
              {product.name}
            </span>

          </div>

        </div>

      </div>

      {/* Product */}
      <section className="relative overflow-hidden">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-red-700/[0.07] blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-12 lg:grid-cols-2 lg:px-8 lg:py-20">

          {/* Image */}
          <div className="relative">

            <div className="sticky top-24">

              <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#171717] to-[#080808] p-8">

                <div className="absolute h-[300px] w-[300px] rounded-full bg-red-600/20 blur-[100px]" />

                <div className="absolute h-[340px] w-[340px] rounded-full border border-white/[0.04]" />

                <div className="absolute h-[460px] w-[460px] rounded-full border border-white/[0.03]" />

                {/* REAL IMAGE */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="relative z-10 max-h-[460px] w-full max-w-[460px] object-contain drop-shadow-[0_40px_50px_rgba(0,0,0,.9)] transition duration-500 hover:scale-105"
                />

                <span className="absolute left-6 top-6 z-20 rounded-full border border-red-500/20 bg-red-500/10 px-3 py-2 text-[9px] font-bold uppercase tracking-[1.5px] text-red-400">
                  {product.badge}
                </span>

              </div>

              <div className="mt-4 flex justify-center gap-2 text-center text-[10px] text-gray-700">
                <ShieldCheck size={14} />
                Product packaging may vary by available stock.
              </div>

            </div>

          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">

            <span className="w-fit rounded-full border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-red-400">
              {product.category}
            </span>

            <h1 className="mt-6 text-5xl font-black tracking-[-2px] text-white sm:text-6xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-gray-600">
              {product.brand}
            </p>

            {/* Rating */}
            <div className="mt-5 flex items-center gap-3">

              <div className="flex gap-1 text-yellow-400">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    size={15}
                    fill="currentColor"
                  />
                ))}
              </div>

              <strong className="text-sm text-white">
                {product.rating}
              </strong>

              <span className="text-xs text-gray-600">
                ({product.reviews} reviews)
              </span>

            </div>

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-500">
              {product.description}
            </p>

            {/* Price */}
            <div className="mt-8 border-y border-white/10 py-6">

              <p className="text-[9px] font-bold uppercase tracking-[2px] text-gray-700">
                Starting From
              </p>

              <div className="mt-2 flex items-center gap-3">

                <span className="text-3xl font-black text-white">
                  {product.price}
                </span>

                <del className="text-sm text-gray-700">
                  {product.oldPrice}
                </del>

              </div>

            </div>

            {/* CTA */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              <a
                href={getWhatsAppLink(message)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl bg-green-600 text-sm font-extrabold text-white transition hover:bg-green-500"
              >
                <MessageCircle size={19} />
                Enquire on WhatsApp
              </a>

              <a
                href={`tel:+91${STORE.phone}`}
                className="inline-flex h-14 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] text-sm font-extrabold text-white transition hover:bg-white/[0.07]"
              >
                <Phone size={18} />
                Call Store
              </a>

            </div>

            {/* Address */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.02] p-5">

              <div className="flex gap-4">

                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-500/10 text-red-500">
                  <MapPin size={19} />
                </div>

                <div>

                  <h3 className="text-sm font-bold text-white">
                    Visit Our Store
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-gray-600">
                    {STORE.address}
                  </p>

                  <a
                    href={getMapsLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300"
                  >
                    Get Directions
                    <ArrowRight size={13} />
                  </a>

                </div>

              </div>

            </div>

            {/* Features */}
            <div className="mt-8">

              <p className="text-[10px] font-bold uppercase tracking-[2px] text-gray-700">
                Product Highlights
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">

                {product.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >

                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-red-500/10 text-red-400">
                      <Check size={12} />
                    </span>

                    <span className="text-xs leading-5 text-gray-500">
                      {feature}
                    </span>

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Related */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-white/10 bg-[#080808] py-16">

          <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="flex items-end justify-between">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[2px] text-red-500">
                  More Products
                </p>

                <h2 className="mt-2 text-3xl font-black text-white">
                  More from {product.category}
                </h2>

              </div>

              <Link
                href="/products"
                className="hidden items-center gap-2 text-xs font-bold text-gray-500 hover:text-white sm:flex"
              >
                View All
                <ArrowRight size={15} />
              </Link>

            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">

              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition hover:-translate-y-1 hover:border-red-500/30"
                >

                  <div className="relative flex h-[280px] items-center justify-center bg-gradient-to-br from-[#171717] to-[#080808]">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-[235px] w-[85%] object-contain transition duration-500 group-hover:scale-110"
                    />

                  </div>

                  <div className="p-5">

                    <p className="text-[9px] uppercase tracking-[2px] text-gray-700">
                      {item.category}
                    </p>

                    <h3 className="mt-2 font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-600">
                      {item.brand}
                    </p>

                    <div className="mt-4 flex items-center justify-between">

                      <span className="font-black text-white">
                        {item.price}
                      </span>

                      <ArrowRight
                        size={16}
                        className="text-gray-700 group-hover:text-red-500"
                      />

                    </div>

                  </div>

                </Link>
              ))}

            </div>

          </div>

        </section>
      )}

    </main>
  );
}