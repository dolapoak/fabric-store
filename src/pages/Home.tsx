import { Link } from "react-router-dom";
import { fabrics } from "../data/fabrics";
import ProductCard from "../components/ProductCard";

function Home() {
  const featured = fabrics.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-100 text-center py-24 px-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-yellow-500 dark:text-yellow-400">
          PREMIUM & AFFORDABLE FABRICS
        </h1>

        <p className="text-gray-600 mb-8">
          Shop Ankara, Lace, Cotton and more — sold per yard.
        </p>

        <Link to="/shop">
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-lg">
            SHOP FABRICS
          </button>
        </Link>
      </section>

      {/* Featured Fabrics */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-10 text-center">
          FEATURED FABRICS
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((fabric) => (
            <ProductCard key={fabric.id} {...fabric} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
