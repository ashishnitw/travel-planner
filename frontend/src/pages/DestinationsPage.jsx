// src/pages/DestinationsPage.jsx
export default function DestinationsPage() {
  const destinations = [
    { name: "Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80" },
    { name: "Bali", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
    { name: "Tokyo", img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=600&q=80" },
    { name: "New York", img: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=600&q=80" },
    { name: "Sydney", img: "https://images.unsplash.com/photo-1506973035872-a4c36b63b7f9?auto=format&fit=crop&w=600&q=80" },
    { name: "Kyoto", img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=600&q=80" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
      {/* Hero */}
      <section className="relative bg-white/70 backdrop-blur-md border-b border-gray-200 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Discover Destinations</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explore top travel destinations with our curated recommendations.
        </p>
      </section>

      {/* Destinations Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {destinations.map((dest, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg transition"
          >
            <img
              src={dest.img}
              alt={dest.name}
              className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
            />
            <div className="p-4 border-t border-gray-200 text-center">
              <h3 className="text-lg font-medium">{dest.name}</h3>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
