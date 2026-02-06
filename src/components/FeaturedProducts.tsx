import ProductCard from "./ProductCard";

// Temporary Fake Data (We will replace this with Database data later)
const PRODUCTS = [
  {
    id: "1",
    title: "Ashwagandha Root Powder",
    category: "Immunity",
    price: "LKR 1,200",
    image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "2",
    title: "Herbal Hair Oil",
    category: "Hair Care",
    price: "LKR 2,500",
    image: "https://images.unsplash.com/photo-1528740561666-dc24705f0e17?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "3",
    title: "Triphala Capsules",
    category: "Digestion",
    price: "LKR 1,800",
    image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "4",
    title: "Sandalwood Face Pack",
    category: "Skin Care",
    price: "LKR 950",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
            Curated Natural Remedies
          </h2>
          <p className="text-gray-500 text-lg">
            Hand-picked Ayurvedic essentials prepared with traditional methods for your well-being.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product) => (
            <ProductCard 
              key={product.id}
              id={product.id}
              title={product.title}
              category={product.category}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>

      </div>
    </section>
  );
}