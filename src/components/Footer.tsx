import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-yellow-500 mb-3">
            DMX FABRICS
          </h2>
          <p className="text-sm text-gray-400">
            Premium African fabrics for modern and traditional fashion.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <Link to="/shop" className="hover:text-yellow-500 transition">
                Shop
              </Link>
            </li>

            <li>
              <Link to="/cart" className="hover:text-yellow-500 transition">
                Cart
              </Link>
            </li>

            <li>
              <Link to="/checkout" className="hover:text-yellow-500 transition">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>

          <ul className="space-y-2 text-gray-400">
            <li>
              <a
                href="https://wa.me/2340000000000"
                target="_blank"
                rel= "noopener noreferrer"
                className="hover:text-yellow-500 transition"
              >
                WhatsApp
              </a>
            </li>

            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-500 transition"
              >
                Instagram
              </a>
            </li>

            <li>
              <a
                href="mailto:dmxfabrics@email.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-500 transition"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 text-sm pb-6">
        © {new Date().getFullYear()} DMX FABRICS. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
