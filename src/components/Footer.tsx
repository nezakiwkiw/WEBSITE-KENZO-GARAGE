import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Wrench } from 'lucide-react';

export default function Footer() {
  const address = 'Taman Andhang Pangrenan, Windusara, Karangklesem, Kec. Purwokerto Utara, Kabupaten Banyumas, Jawa Tengah 53144';
  const waNumber = '+62 815-7598-6826';
  const waLink = 'https://wa.me/6281575986826?text=Halo%20Kenzo%20Garage%2C%20Saya%20tertarik%20dengan%20layanan%20yang%20tersedia%20dan%20ingin%20mendapatkan%20informasi%20lebih%20lanjut.%20Terima%20kasih.';

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/garagekenzo.id?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
      color: 'hover:bg-gradient-to-tr hover:from-yellow-500 hover:to-purple-600',
      svg: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      )
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/kenzogarage68',
      color: 'hover:bg-blue-600',
      svg: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      )
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@kenzogarage58',
      color: 'hover:bg-neutral-800 hover:border-cyan-400 hover:text-rose-500',
      svg: (
        <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
          <path d="M12.525.02c1.31.03 2.612.44 3.723 1.205C15.882 3.326 14.8 4.7 14.85 6.45c1.61-.17 3.01-.98 3.84-2.31.06-.1.14-.14.24-.12.42.08.85.12 1.28.14.07 0 .1.03.09.1-.11 1.74-.95 3.25-2.27 4.31.87.16 1.7.12 2.53-.13.06-.02.1 0 .1.06-.04.42-.1.84-.18 1.25-.01.07-.05.11-.12.11-.79.03-1.57-.15-2.29-.49.03 4.29-1.25 7.82-4.72 9.87-2.61 1.54-5.59 1.72-8.41.74C1.94 18.9.3 15.65.04 12.17c-.36-4.78 3.06-9.17 7.9-9.45.1-.01.12.05.12.13-.02.83-.02 1.66 0 2.49 0 .09-.04.13-.13.14-2.69.24-4.66 1.94-4.87 4.67-.23 3 1.9 5.76 4.9 5.91 2.92.14 5.37-1.89 5.6-4.8.06-.72.03-1.45.03-2.17V.07c0-.05.03-.08.08-.07.95.03 1.9-.03 2.85.02z" />
        </svg>
      )
    }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="kontak" className="bg-zinc-950 border-t border-zinc-800 pt-16 pb-8 text-zinc-400 relative overflow-hidden">
      {/* Footer background glows */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-br from-red-600 to-orange-500 p-2 rounded-lg text-white">
                <Wrench className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider text-white">
                KENZO<span className="text-red-500"> GARAGE</span>
              </span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed font-sans">
              Bengkel otomotif premium spesialis Body Repair, Auto Detailing, Service AC, Dinamo, dan Central Lock. Kami berdedikasi tinggi memberikan pengerjaan paling presisi, jujur, dan bergaransi untuk kendaraan kesayangan Anda.
            </p>
          </div>

          {/* Navigation Links Col */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-white font-display font-bold text-base tracking-wider uppercase border-l-2 border-red-500 pl-3">
              Navigasi
            </h4>
            <ul className="space-y-3 font-sans text-sm">
              <li>
                <a
                  href="#beranda"
                  onClick={(e) => handleNavClick(e, '#beranda')}
                  className="hover:text-red-500 transition-colors"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="#layanan"
                  onClick={(e) => handleNavClick(e, '#layanan')}
                  className="hover:text-red-500 transition-colors"
                >
                  Layanan Kami
                </a>
              </li>
              <li>
                <a
                  href="#lokasi"
                  onClick={(e) => handleNavClick(e, '#lokasi')}
                  className="hover:text-red-500 transition-colors"
                >
                  Peta Lokasi
                </a>
              </li>
              <li>
                <a
                  href="#kontak"
                  onClick={(e) => handleNavClick(e, '#kontak')}
                  className="hover:text-red-500 transition-colors"
                >
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Contact and Social Col */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="text-white font-display font-bold text-base tracking-wider uppercase border-l-2 border-red-500 pl-3">
              Hubungi Kami & Sosial Media
            </h4>
            
            <div className="space-y-4">
              <p className="text-sm text-zinc-400 font-sans">
                Hubungi kami via WhatsApp untuk konsultasi kerusakan, booking jadwal servis, atau tanya kisaran estimasi harga.
              </p>

              {/* Huge WhatsApp CTA Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base px-6 py-4 rounded-xl shadow-lg shadow-emerald-950/40 w-full justify-center sm:justify-start transition-colors duration-300"
                >
                  {/* Custom Official WhatsApp Icon */}
                  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-2.02 0-3.659 1.635-3.659 3.659 0 .543.12 1.055.33 1.52l-.353 1.29 1.322-.347c.451.213.957.336 1.49.336 2.02 0 3.659-1.635 3.659-3.659 0-2.024-1.639-3.659-3.659-3.659zm2.185 5.168c-.09.252-.522.483-.717.513-.195.03-.39.045-.585.045-.48 0-.96-.135-1.35-.39-.24-.15-.465-.345-.69-.57l-.06-.06a4.254 4.254 0 01-.735-.975c-.345-.555-.51-.975-.51-1.395 0-.42.21-.615.3-.705.09-.09.195-.135.285-.135.09 0 .18 0 .255.015.09.015.195.03.285.24.105.24.345.84.375.9.03.06.045.135.015.21-.03.075-.075.135-.135.21-.06.075-.12.135-.18.21-.06.06-.12.135-.06.24.12.21.36.585.735.915.48.435.885.57 1.02.63.135.06.21.045.27-.03.06-.075.255-.3.33-.405.075-.105.15-.09.24-.06.09.03.57.27.675.315.105.045.18.075.21.12.03.045.03.27-.06.525zm-2.185-11.34C5.3 0 0 5.3 0 11.83c0 2.09.54 4.12 1.59 5.9L.1 24l6.45-1.69c1.72.94 3.66 1.44 5.63 1.44C18.7 23.75 24 18.45 24 11.83 24 5.3 18.7 0 12.18 0zm0 21.84c-1.83 0-3.62-.49-5.18-1.42l-.37-.22-3.85 1.01 1.03-3.76-.24-.39c-1.02-1.63-1.56-3.51-1.56-5.46C2.01 5.43 7.03 2.4 12.18 2.4c5.15 0 10.17 4.13 10.17 9.43 0 5.3-5.02 10.01-10.17 10.01z" />
                  </svg>
                  <span>WhatsApp Chat: {waNumber}</span>
                </a>
              </motion.div>
            </div>

            {/* Social Media Links row with official colors on hover */}
            <div className="space-y-3 pt-4">
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-display font-semibold">
                Kunjungi Media Sosial Kami
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-zinc-900/60 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white transition-all duration-300 ${social.color} hover:scale-110 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/60`}
                    title={social.name}
                  >
                    {social.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="border-t border-zinc-900/80 pt-8 mt-4 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-zinc-500 text-center sm:text-left space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} Kenzo Garage. Hak Cipta Dilindungi.</p>
          <p className="flex items-center space-x-1 justify-center">
            <span>Crafted with Precision for Premium Automotives</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
