import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { fabrics } from "../data/fabrics";

function Shop() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    "all",
    "ankara",
    "lace",
    "cotton",
    "silk",
    "kaftan",
    "aso-oke",
  ];

  const filteredFabrics = fabrics.filter((fabric) => {
    const matchesSearch = fabric.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "all" || fabric.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-center mb-8">SHOP FABRICS</h1>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search fabrics..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded border dark:bg-gray-800 dark:border-gray-700"
        />
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded font-medium transition
            ${
              activeCategory === category
                ? "bg-[#D4AF37] text-black"
                : "bg-[#D4AF37]/80 text-black hover:bg-[#D4AF37]"
            }`}
          >
            {category.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredFabrics.map((fabric) => (
          <ProductCard
            key={fabric.id}
            id={fabric.id}
            name={fabric.name}
            price={fabric.price}
            image={fabric.image}
            rating={fabric.rating}
          />
        ))}
      </div>
    </div>
  );
}

export default Shop;
