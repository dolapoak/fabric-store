import { useState } from "react";
import { useCart } from "../context/CartContext";
import { supabase } from "../services/supabase";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("store").insert([
      {
        name,
        email,
        phone,
        address,
        items: cart,
        total,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Order failed: " + error.message);
      return;
    }

    clearCart();

    setName("");
    setEmail("");
    setPhone("");
    setAddress("");

    navigate("/order-success");
  };

  const whatsappOrder = () => {
    const items = cart
      .map((item) => `${item.name} x${item.quantity}`)
      .join("%0A");

    const message = `Hello DMX Fabrics,%0A%0AI want to order:%0A${items}%0A%0ATotal: ₦${total.toLocaleString()}`;

    const phoneNumber = "234XXXXXXXXXX";

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold mb-10 text-center">Checkout</h1>

      <form onSubmit={handleOrder} className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-3 dark:bg-gray-800"
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-3 dark:bg-gray-800"
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-3 dark:bg-gray-800"
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          className="w-full border rounded-lg px-4 py-3 dark:bg-gray-800"
        />

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-[#D4AF37] text-black py-3 rounded-lg font-semibold"
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>

        <button
          type="button"
          onClick={whatsappOrder}
          className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold"
        >
          Order via WhatsApp
        </button>
      </form>

      <div className="mt-10 border-t pt-6">
        <h2 className="font-semibold mb-4">Order Summary</h2>

        {cart.map((item) => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>
              {item.name} × {item.quantity}
            </span>

            <span>₦{(item.price * item.quantity).toLocaleString()}</span>
          </div>
        ))}

        <div className="flex justify-between font-bold mt-4">
          <span>Total</span>
          <span>₦{total.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
