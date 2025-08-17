import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/70 backdrop-blur-md border-b border-gray-200 shadow-sm"
          : "bg-white/30 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-gray-800">
          TravelMate
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-gray-900 transition">Home</Link>
          <Link to="/destinations" className="hover:text-gray-900 transition">Destinations</Link>
          <Link to="/about" className="hover:text-gray-900 transition">About</Link>
          <Link to="/contact" className="hover:text-gray-900 transition">Contact</Link>
          <button className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-50 transition font-medium">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-700"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/70 backdrop-blur-md border-t border-gray-200 shadow-sm">
          <div className="flex flex-col px-6 py-4 gap-4 text-gray-700 font-medium">
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/destinations" onClick={() => setIsOpen(false)}>Destinations</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
            <button className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-50 transition font-medium">
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
