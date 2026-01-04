import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState("beranda");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { id: "beranda", label: "Beranda" },
    { id: "profil", label: "Profil" },
    { id: "akademik", label: "Akademik" },
    { id: "fasilitas", label: "Fasilitas" },
    { id: "galeri", label: "Galeri" },
    { id: "kontak", label: "Kontak" },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"
    }`}>
      {/* Top Bar */}
      <div className="border-b border-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-12 text-sm text-gray-600">
            <div className="flex items-center gap-6">
              <a href="tel:+6202317996843" className="flex items-center gap-2 hover:text-gray-900 transition-colors">
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">(0231) 7996843</span>
              </a>
              <a href="mailto:info@sdn1sadewata.sch.id" className="hidden md:flex items-center gap-2 hover:text-gray-900 transition-colors">
                <Mail className="w-3.5 h-3.5" />
                <span>info@sdn1sadewata.sch.id</span>
              </a>
            </div>
            <span className="text-xs font-medium">Akreditasi A</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-4 group">
            <div className="relative w-14 h-14 flex-shrink-0">
              <img
                src="/image/logo.png"
                alt="Logo SDN 1 Sadewata"
                className="w-full h-full object-contain"
                onError={(e) => {
                  // Fallback jika logo tidak ditemukan
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              {/* Fallback Logo */}
              <div className="hidden w-full h-full bg-gray-900 rounded-lg items-center justify-center">
                <span className="text-xl font-bold text-white">SD</span>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-gray-900 tracking-tight leading-tight">SDN 1 Sadewata</div>
              <div className="text-xs text-gray-500 font-medium">Sekolah Dasar Negeri</div>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  activeMenu === item.id ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {item.label}
                {activeMenu === item.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-900"></span>
                )}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
              Daftar PPDB
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-900"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 py-6 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMenu(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
                  activeMenu === item.id ? "text-gray-900 bg-gray-50" : "text-gray-600"
                }`}
              >
                {item.label}
              </button>
            ))}
            <button className="w-full mt-4 px-4 py-3 bg-gray-900 text-white text-sm font-medium rounded-lg">
              Daftar PPDB
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
