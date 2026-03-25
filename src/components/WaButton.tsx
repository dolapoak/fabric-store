function WhatsAppButton() {
  const phone = "234901234320059"; // replace with your number

  const message = encodeURIComponent(
    "Hello DMX Fabrics, I want to make an inquiry.",
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg hover:scale-105 transition"
    >
      WhatsApp
    </a>
  );
}

export default WhatsAppButton;
