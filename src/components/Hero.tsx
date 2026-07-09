import { motion } from 'motion/react';
import { ArrowRight, Shield, Award, PenTool as Tool } from 'lucide-react';
import heroBg from '../assets/images/kenzo_garage_hero_1783579002212.jpg';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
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
    <section id="beranda" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Parallax & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Kenzo Garage Workshop"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
        {/* Dark radial and linear gradients with frosted glass backing */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#09090b_80%)] opacity-70" />
      </div>

      {/* Decorative metal grill pattern at the bottom boundary */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-zinc-950 to-transparent z-10" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 md:py-32 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 text-left space-y-6 sm:space-y-8">
            {/* Upper tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-red-950/30 border border-red-600/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-red-400 tracking-wider uppercase font-display"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>Premium Automotive Workshop & Detailing</span>
            </motion.div>

            {/* Main tagline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl font-black uppercase leading-[1.1] mb-6 italic tracking-tighter text-white"
            >
              Rawat Mobil Anda <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-orange-500 to-red-500">
                dengan Standar Tertinggi
              </span>
            </motion.h1>

            {/* Paragraph descriptor */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-zinc-400 text-base sm:text-lg max-w-2xl font-sans leading-relaxed border-l-2 border-red-600 pl-6"
            >
              Kenzo Garage menghadirkan layanan spesialis perbaikan bodi (Body Repair), poles & coating (Auto Detailing), perawatan AC, dinamo, dan sistem kelistrikan (Central Lock) dengan pengerjaan presisi dan jaminan kepuasan.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4"
            >
              <button
                onClick={() => scrollToSection('#layanan')}
                className="group flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl text-base font-bold tracking-wide shadow-lg shadow-red-900/30 transition-all duration-300 hover:-translate-y-1"
              >
                <span>Lihat Layanan Kami</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://wa.me/6281575986826?text=Halo%20Kenzo%20Garage%2C%20Saya%20tertarik%20dengan%20layanan%20yang%20tersedia%20dan%20ingin%20mendapatkan%20informasi%20lebih%20lanjut.%20Terima%20kasih."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-red-600/50 backdrop-blur-md text-white hover:text-red-500 px-8 py-4 rounded-xl text-base font-bold tracking-wide transition-all duration-300 hover:-translate-y-1"
              >
                <span>Konsultasi Gratis</span>
              </a>
            </motion.div>
          </div>
        </div>

        {/* Highlight Badges / Quick Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 md:mt-24 border-t border-zinc-800/80 pt-8"
        >
          <div className="flex items-start space-x-4 group">
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 p-3 rounded-lg text-red-500 group-hover:text-red-400 group-hover:border-red-500/50 transition-colors duration-300">
              <Shield className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-base">Garansi Hasil Berkualitas</h3>
              <p className="text-zinc-500 text-sm mt-1">Kami menjamin kepuasan dari setiap detail pengerjaan.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 group">
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 p-3 rounded-lg text-red-500 group-hover:text-red-400 group-hover:border-red-500/50 transition-colors duration-300">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-base">Teknisi Spesialis Berpengalaman</h3>
              <p className="text-zinc-500 text-sm mt-1">Dikerjakan oleh tim ahli dengan keahlian bertahun-tahun.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4 group">
            <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/50 p-3 rounded-lg text-red-500 group-hover:text-red-400 group-hover:border-red-500/50 transition-colors duration-300">
              <Tool className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-base">Kejujuran & Ketelitian</h3>
              <p className="text-zinc-500 text-sm mt-1">Estimasi biaya yang jujur, transparan, dan pengerjaan teliti.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
