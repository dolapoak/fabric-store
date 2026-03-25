import { useCart } from "../context/CartContext";

type CartItemType = {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartItemProps = {
  item: CartItemType;
};

function CartItem({ item }: CartItemProps) {
  const { removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className="flex items-center justify-between border rounded-lg p-4">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 object-cover rounded"
        />

        <div>
          <h3 className="font-semibold">{item.name}</h3>

          <p className="text-yellow-600">
            ₦{item.price.toLocaleString()} / yard
          </p>

          {/* Quantity Controls */}
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={() => decreaseQuantity(item.id)}
              className="bg-gray-200 px-3 py-1 rounded"
            >
              -
            </button>

            <span className="font-semibold">{item.quantity}</span>

            <button
              onClick={() => increaseQuantity(item.id)}
              className="bg-gray-200 px-3 py-1 rounded"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <button
        onClick={() => removeFromCart(item.id)}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Remove
      </button>
    </div>
  );
}

export default CartItem;
