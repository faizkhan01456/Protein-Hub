export const products = [
  {
    id: 1,
    slug: "whey-protein",
    name: "Whey Protein",
    brand: "Optimum Nutrition",
    category: "Whey Protein",
    price: "₹5,079",
    oldPrice: "₹5,599",
    rating: 4.9,
    reviews: 21,
    badge: "Best Seller",
    image: "/images/products/whey.png",
    description:
      "Premium whey protein options for customers following an active fitness routine.",
    features: [
      "Premium whey protein",
      "Multiple flavours",
      "Multiple pack sizes",
      "Ask store for current availability",
    ],
  },

  {
    id: 2,
    slug: "whey-isolate",
    name: "Whey Isolate",
    brand: "Premium Nutrition",
    category: "Whey Protein",
    price: "₹3,999",
    oldPrice: "₹4,499",
    rating: 4.8,
    reviews: 15,
    badge: "Premium",
    image: "/images/products/whey-isolate.png",
    description:
      "Premium whey isolate options available through the store.",
    features: [
      "Whey isolate category",
      "Premium nutrition",
      "Multiple sizes",
      "Check current stock",
    ],
  },

  {
    id: 3,
    slug: "mass-gainer",
    name: "Mass Gainer",
    brand: "Fitness Nutrition",
    category: "Mass Gainer",
    price: "₹2,499",
    oldPrice: "₹2,899",
    rating: 4.8,
    reviews: 18,
    badge: "Popular",
    image: "/images/products/mass-gainer.png",
    description:
      "Mass gainer options for customers working toward their fitness and nutrition goals.",
    features: [
      "Mass gainer nutrition",
      "Multiple flavours",
      "Different pack sizes",
      "Ask store for available brands",
    ],
  },

  {
    id: 4,
    slug: "creatine",
    name: "Creatine Monohydrate",
    brand: "Performance Nutrition",
    category: "Creatine",
    price: "₹899",
    oldPrice: "₹1,099",
    rating: 4.9,
    reviews: 27,
    badge: "Top Pick",
    image: "/images/products/creatine.png",
    description:
      "Creatine supplement options for customers following strength-focused training routines.",
    features: [
      "Creatine monohydrate",
      "Performance nutrition",
      "Convenient format",
      "Check available brands",
    ],
  },

  {
    id: 5,
    slug: "pre-workout",
    name: "Pre-Workout",
    brand: "Performance Nutrition",
    category: "Pre-Workout",
    price: "₹1,499",
    oldPrice: "₹1,799",
    rating: 4.7,
    reviews: 13,
    badge: "Hot",
    image: "/images/products/pre-workout.png",
    description:
      "Pre-workout nutrition products for customers preparing for intense training sessions.",
    features: [
      "Pre-training formula",
      "Multiple brands",
      "Different flavours",
      "Ask store for availability",
    ],
  },

  {
    id: 6,
    slug: "multivitamin",
    name: "Daily Multivitamin",
    brand: "Wellness Nutrition",
    category: "Vitamins",
    price: "₹799",
    oldPrice: "₹999",
    rating: 4.8,
    reviews: 11,
    badge: "Daily",
    image: "/images/products/multivitamin.png",
    description:
      "Daily wellness and vitamin supplement options.",
    features: [
      "Daily vitamin category",
      "Convenient format",
      "Multiple brands",
      "Check current stock",
    ],
  },

  {
    id: 7,
    slug: "bcaa",
    name: "BCAA",
    brand: "Recovery Nutrition",
    category: "Recovery",
    price: "₹1,299",
    oldPrice: "₹1,499",
    rating: 4.6,
    reviews: 9,
    badge: "Popular",
    image: "/images/products/bcaa.png",
    description:
      "Recovery-focused nutrition products for workout routines.",
    features: [
      "Recovery nutrition",
      "Convenient format",
      "Multiple flavours",
      "Contact store for availability",
    ],
  },
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}