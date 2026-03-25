import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
};

function ProductCard({ id, name, price, image, rating }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    addToCart({
      id,
      name,
      price,
      image,
      quantity: 1,
    });
  };

  return (
    <div className="border rounded-lg overflow-hidden bg-white dark:bg-gray-900 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <Link to={`/product/${id}`}>
        <img
          src={image}
          alt={name}
          className="w-full h-56 object-cover transition-transform duration-300 hover:scale-105"
        />

        <div className="p-4">
          <h3 className="font-semibold mb-1">{name}</h3>

          <p className="text-sm text-yellow-500 mb-2">⭐ {rating}</p>

          <p className="text-yellow-600 font-semibold mb-3">
            ₦{price.toLocaleString()} / yard
          </p>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={handleAdd}
          className="w-full bg-[#D4AF37] text-black py-2 rounded-lg font-semibold hover:opacity-90"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
