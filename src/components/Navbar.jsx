import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // تغيير لون النافبار عند التمرير
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // غلق المنيو عند تغيير الصفحة
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full top-0 left-0 z-[900] transition-all duration-300 ${
        scrolled
           ? "bg-slate-900/90 backdrop-blur-md shadow-lg"
          : "bg-slate-900/90 backdrop-blur-md shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-400">
          DevDocs
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-200 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-400 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link to="/laravel" className="hover:text-red-400 transition-colors">
              Laravel
            </Link>
          </li>
          <li>
            <Link to="/react" className="hover:text-sky-400 transition-colors">
              React
            </Link>
          </li>
          <li>
            <Link to="/html" className="hover:text-sky-400 transition-colors">
              Html
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-gray-200 focus:outline-none"
        >
          {menuOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-gray-700 shadow-xl flex flex-col items-center py-4 space-y-3 text-gray-200"
        >
          <li>
            <Link
              to="/"
              className="text-lg hover:text-blue-400 transition-all"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/laravel"
              className="text-lg hover:text-red-400 transition-all"
            >
              Laravel
            </Link>
          </li>
          <li>
            <Link
              to="/react"
              className="text-lg hover:text-sky-400 transition-all"
            >
              React
            </Link>
          </li>
        </motion.ul>
      )}
    </motion.nav>
  );
}
