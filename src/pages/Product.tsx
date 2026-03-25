import { useParams } from "react-router-dom";
import { fabrics } from "../data/fabrics";
import { useCart } from "../context/CartContext";

function Product() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = fabrics.find((fabric) => fabric.id === Number(id));

  if (!product) {
    return <div className="p-10">Product not found</div>;
  }

  return (
    <div className="p-10 max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
      <img
        src={product.image}
        alt={product.name}
        className="w-full rounded-lg"
      />

      <div>
        <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

        <p className="text-yellow-500 text-xl font-semibold mb-4">
          ₦{product.price.toLocaleString()} / yard
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Premium quality fabric perfect for traditional and modern outfits.
        </p>

        <button
          onClick={() =>
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity: 1,
            })
          }
          className="bg-yellow-500 text-black px-6 py-3 rounded hover:bg-yellow-600"
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
}

export default Product;
