import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-green-500">
          ✅ Order Placed Successfully
        </h1>

        <p className="mb-6 text-gray-600 dark:text-gray-300">
          Thank you for shopping with DMX Fabrics. Your order has been received
          and will be processed soon.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:opacity-90"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSuccess;
