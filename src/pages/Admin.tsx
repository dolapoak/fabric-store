import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

type Item = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  total: number;
  created_at: string;
  items: Item[];
};

function Admin() {
  const adminPassword = "dmxadmin123";

  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  // Check password
  const handleLogin = () => {
    if (password === adminPassword) {
      setAuthorized(true);
    } else {
      alert("Wrong password");
    }
  };

  // Load orders
  useEffect(() => {
    if (!authorized) return;

    const loadOrders = async () => {
      const { data, error } = await supabase
        .from("store")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        setOrders(data);
      }
    };

    loadOrders();
  }, [authorized]);

  // Delete order
  const deleteOrder = async (id: string) => {
    const confirmDelete = confirm("Delete this order?");
    if (!confirmDelete) return;

    const { error } = await supabase.from("store").delete().eq("id", id);

    if (!error) {
      setOrders((prev) => prev.filter((order) => order.id !== id));
    }
  };

  // Login Screen
  if (!authorized) {
    return (
      <div className="max-w-md mx-auto py-40 text-center">
        <h1 className="text-2xl font-bold mb-6">Admin Login</h1>

        <input
          type="password"
          placeholder="Enter admin password"
          className="border px-4 py-2 w-full mb-4 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-black text-white px-6 py-2 rounded hover:opacity-80"
        >
          Login
        </button>
      </div>
    );
  }

  // Admin Orders Dashboard
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      <h1 className="text-3xl font-bold mb-10">Admin Orders</h1>

      {orders.length === 0 && <p>No orders yet.</p>}

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-lg p-6 bg-white dark:bg-gray-900"
          >
            <h2 className="font-semibold text-lg">{order.name}</h2>

            <p>{order.email}</p>
            <p>{order.phone}</p>
            <p>{order.address}</p>

            <div className="mt-4 border-t pt-4">
              <p className="font-semibold mb-2">Items</p>

              {order.items?.map((item) => (
                <p key={item.id}>
                  {item.name} × {item.quantity}
                </p>
              ))}
            </div>

            <p className="mt-3 font-semibold text-yellow-600">
              ₦{order.total.toLocaleString()}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {new Date(order.created_at).toLocaleString()}
            </p>

            <button
              onClick={() => deleteOrder(order.id)}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Delete Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;
