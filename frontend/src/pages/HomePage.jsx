import { Link } from "react-router-dom";

export default function HomePage() {
  const popularDestinations = [
    { name: "Paris", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80" },
    { name: "Bali", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
    { name: "Tokyo", img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=600&q=80" },
    { name: "New York", img: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=600&q=80" },
    { name: "Sydney", img: "https://images.unsplash.com/photo-1506973035872-a4c36b63b7f9?auto=format&fit=crop&w=600&q=80" },
    { name: "Kyoto", img: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=600&q=80" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative bg-white/70 backdrop-blur-md border-b border-gray-200 py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
          <div className="md:flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Plan Your Perfect Trip</h1>
            <p className="text-gray-500 mb-6">
              Discover destinations, organize itineraries, and create unforgettable memories effortlessly.
            </p>
            <Link className="px-6 py-3 border border-gray-400 rounded-lg hover:bg-gray-50 transition font-medium" to="/destinations">
              Explore Destinations
            </Link>
          </div>
          <div className="md:flex-1">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Travel"
              className="rounded-2xl shadow-lg w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Popular Destinations</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {popularDestinations.map((dest, i) => (
            <div key={i} className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition">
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
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {[
          { title: "Smart Planning", desc: "Organize itineraries effortlessly." },
          { title: "Exclusive Deals", desc: "Get best offers on flights and stays." },
          { title: "Seamless Experience", desc: "All bookings in one platform." },
        ].map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition text-center">
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-500">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 text-center border-t border-gray-200">
        <h2 className="text-3xl font-bold mb-4">Ready to start your journey?</h2>
        <p className="text-gray-500 mb-6">Plan smarter, travel better, and create stories worth telling.</p>
        <Link className="px-8 py-4 border border-gray-400 rounded-lg hover:bg-gray-50 transition font-medium" to="/destinations">
          Start Exploring
        </Link>
      </section>
    </div>
  );
}
