import { MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, ArrowRight } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { label: "Tentang Kami", href: "#" },
    { label: "Visi & Misi", href: "#" },
    { label: "Struktur Organisasi", href: "#" },
    { label: "Prestasi", href: "#" },
  ];

  const academicLinks = [
    { label: "Kurikulum", href: "#" },
    { label: "Ekstrakurikuler", href: "#" },
    { label: "Kalender Akademik", href: "#" },
    { label: "Jadwal Pelajaran", href: "#" },
  ];

  const informationLinks = [
    { label: "PPDB", href: "#" },
    { label: "Berita & Artikel", href: "#" },
    { label: "Galeri", href: "#" },
    { label: "Kontak", href: "#" },
  ];

  const socialMedia = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ];

  return (
    <footer className="relative bg-gray-950 text-gray-300">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-transparent pointer-events-none"></div>

      <div className="relative container mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-12 h-12 flex-shrink-0">
                  <img
                    src="/image/logo.png"
                    alt="Logo SDN 1 Sadewata"
                    className="w-full h-full object-contain brightness-0 invert"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full bg-white rounded-lg items-center justify-center">
                    <span className="text-lg font-bold text-gray-900">SD</span>
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-white">SDN 1 Sadewata</div>
                  <div className="text-xs text-gray-400">Sekolah Dasar Negeri</div>
                </div>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-6 max-w-sm">
                Lembaga pendidikan berkualitas yang mengutamakan pengembangan akademik, karakter, dan kreativitas siswa sejak tahun 1985.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a href="#" className="flex items-start gap-3 text-sm text-gray-400 hover:text-white transition-colors group">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 group-hover:text-white" />
                  <span>Jl. Pendidikan No. 123, Sadewata, Banjar, Jawa Barat</span>
                </a>
                <a href="tel:+6202317996843" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 flex-shrink-0 group-hover:text-white" />
                  <span>(0231) 7996843</span>
                </a>
                <a href="mailto:info@sdn1sadewata.sch.id" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors group">
                  <Mail className="w-4 h-4 flex-shrink-0 group-hover:text-white" />
                  <span>info@sdn1sadewata.sch.id</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Tentang</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academic Links */}
            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Akademik</h3>
              <ul className="space-y-3">
                {academicLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Information Links */}
            <div>
              <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider">Informasi</h3>
              <ul className="space-y-3">
                {informationLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-2 group"
                    >
                      <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Copyright */}
            <div className="text-sm text-gray-400 text-center md:text-left">
              © {new Date().getFullYear()} <span className="text-white font-medium">SDN 1 Sadewata</span>. All rights reserved.
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3">
              {socialMedia.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-800 hover:text-white transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Legal Links */}
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Privasi</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative bottom line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-700 to-transparent"></div>
    </footer>
  );
}
