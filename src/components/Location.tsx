import { motion } from 'motion/react';
import { MapPin, Clock, Compass, Navigation } from 'lucide-react';

export default function Location() {
  const address = 'Taman Andhang Pangrenan, Windusara, Karangklesem, Kec. Purwokerto Utara, Kabupaten Banyumas, Jawa Tengah 53144';
  const mapsLink = 'https://maps.app.goo.gl/qtarmUvUbLa9i8Sk6';

  return (
    <section id="lokasi" className="py-20 md:py-28 bg-zinc-950 border-t border-zinc-800 relative">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text details column */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-2 bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-red-500 uppercase tracking-wider font-display"
              >
                <span>Temukan Kami</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
              >
                Lokasi Kenzo Garage
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-zinc-400 text-sm sm:text-base leading-relaxed"
              >
                Bengkel kami terletak di area strategis Purwokerto yang sangat mudah dijangkau. Kunjungi kami untuk konsultasi langsung dan pemeriksaan gratis bersama mekanik andalan kami.
              </motion.p>
            </div>

            {/* Address Details */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start space-x-4 bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm p-5 rounded-2xl"
              >
                <div className="bg-gradient-to-br from-red-600 to-orange-500 p-3 rounded-xl text-white shadow-md shadow-red-900/10">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-base">Alamat Bengkel</h4>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed font-sans">
                    {address}
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start space-x-4 bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm p-5 rounded-2xl"
              >
                <div className="bg-gradient-to-br from-red-600 to-orange-500 p-3 rounded-xl text-white shadow-md shadow-red-900/10">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-base">Jam Operasional</h4>
                  <div className="text-zinc-400 text-sm mt-1 leading-relaxed font-sans space-y-0.5">
                    <p>Senin – Sabtu: 08:00 – 17:00 WIB</p>
                    <p className="text-red-400 font-medium text-xs">Hari Minggu & Hari Besar: Libur</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start space-x-4 bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm p-5 rounded-2xl"
              >
                <div className="bg-gradient-to-br from-red-600 to-orange-500 p-3 rounded-xl text-white shadow-md shadow-red-900/10">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-white font-display font-bold text-base">Petunjuk Lokasi</h4>
                  <p className="text-zinc-400 text-sm mt-1 leading-relaxed font-sans">
                    Berada di kawasan Taman Andhang Pangrenan, Karangklesem. Mudah dicari menggunakan penunjuk arah digital Google Maps.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Click to open full map CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md shadow-red-900/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Navigation className="h-4 w-4" />
                <span>Petunjuk Rute di Google Maps</span>
              </a>
            </motion.div>
          </div>

          {/* Interactive Map Column */}
          <div className="lg:col-span-7 h-[400px] sm:h-[450px] md:h-[500px] relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-2xl p-2.5 flex flex-col group hover:border-red-600/50 transition-all duration-300"
            >
              {/* Top status bar representing custom style */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800/60 text-xs text-zinc-400">
                <span className="flex items-center space-x-1.5 font-display font-medium">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute" />
                  <span className="pl-2">Kenzo Garage (Online)</span>
                </span>
                <span className="font-mono text-[10px]">7.4244° S, 109.2302° E</span>
              </div>

              {/* Iframe wrapper */}
              <div className="relative flex-1 rounded-xl overflow-hidden mt-2 border border-zinc-800/80 bg-zinc-950">
                <iframe
                  src="https://maps.google.com/maps?q=Taman%20Andhang%20Pangrenan,%20Purwokerto&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  className="absolute inset-0 border-0 filter grayscale invert contrast-110 brightness-90 hover:grayscale-0 transition-all duration-500"
                  allowFullScreen
                  loading="lazy"
                  title="Kenzo Garage Location Map"
                />
              </div>

              {/* Float action banner inside the map area */}
              <div className="absolute bottom-6 left-6 right-6 bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 px-4 py-3 rounded-xl flex items-center justify-between shadow-xl shadow-black/80">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 rounded-lg bg-zinc-900 text-red-500">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-white text-xs font-bold font-display">Taman Andhang Pangrenan</h5>
                    <p className="text-zinc-500 text-[10px] sm:text-xs">Purwokerto Utara, Banyumas</p>
                  </div>
                </div>
                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] sm:text-xs px-3.5 py-2 rounded-lg transition-colors"
                >
                  Buka Peta
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
