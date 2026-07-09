import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Wind, Zap, Lock, MessageSquare } from 'lucide-react';
import serviceAcImg from '../assets/images/service_ac_1783583313537.jpg';
import serviceDinamoImg from '../assets/images/service_dinamo_1783583333669.jpg';

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  tag: string;
}

export default function Services() {
  const services: ServiceItem[] = [
    {
      id: 'body-repair',
      title: 'Body Repair',
      tag: 'Restorasi & Estetika',
      description: 'Layanan perbaikan bodi mobil profesional meliputi perbaikan penyok, dempul halus, pengecatan ulang (oven), hingga restorasi bodi total untuk mengembalikan tampilan berkilau seperti baru.',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=800',
      icon: <Shield className="h-6 w-6 text-red-500" />
    },
    {
      id: 'auto-detailing',
      title: 'Auto Detailing',
      tag: 'Proteksi Maksimal',
      description: 'Pembersihan mendalam eksterior & interior secara menyeluruh, poles bodi bertingkat untuk menghilangkan baret halus, serta perlindungan cat premium menggunakan lapisan Nano Ceramic Coating.',
      image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800',
      icon: <Sparkles className="h-6 w-6 text-red-500" />
    },
    {
      id: 'service-ac',
      title: 'Service AC',
      tag: 'Kenyamanan Kabin',
      description: 'Diagnosa, pengisian freon, pembersihan evaporator/kondensor, penggantian filter kabin, serta perbaikan kompresor AC agar kabin mobil Anda dingin maksimal, bersih, dan segar sepanjang perjalanan.',
      image: serviceAcImg,
      icon: <Wind className="h-6 w-6 text-red-500" />
    },
    {
      id: 'service-dinamo',
      title: 'Service Dinamo',
      tag: 'Sistem Pengapian & Starter',
      description: 'Perawatan, perbaikan, dan gulung kumparan dinamo starter (starter motor) maupun alternator (dinamo ampere) agar sistem kelistrikan dan pengisian daya aki mobil berjalan lancar tanpa kendala.',
      image: serviceDinamoImg,
      icon: <Zap className="h-6 w-6 text-red-500" />
    },
    {
      id: 'service-central-lock',
      title: 'Service Central Lock',
      tag: 'Sistem Keamanan',
      description: 'Perbaikan sistem kunci sentral (central lock), penggantian dinamo pistol pintu (actuator), sinkronisasi remote alarm, serta perbaikan modul kelistrikan pintu mobil untuk menjamin keamanan optimal.',
      image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
      icon: <Lock className="h-6 w-6 text-red-500" />
    }
  ];

  const getWaLink = (serviceName: string) => {
    const text = `Halo Kenzo Garage, Saya tertarik dengan layanan ${serviceName} dan ingin mendapatkan informasi lebih lanjut. Terima kasih.`;
    return `https://wa.me/6281575986826?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="layanan" className="py-20 md:py-28 bg-zinc-950 border-t border-zinc-800 relative">
      {/* Subtle light accent */}
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-red-500 uppercase tracking-wider font-display"
          >
            <span>Layanan Profesional Kami</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
          >
            Layanan Spesialis Otomotif
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-zinc-400 text-base sm:text-lg font-sans"
          >
            Dari perbaikan bodi estetis hingga perawatan teknis kelistrikan, kami menyediakan pengerjaan dengan standar bengkel premium untuk semua tipe mobil Anda.
          </motion.p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-zinc-900/40 border border-zinc-800/50 backdrop-blur-sm rounded-2xl overflow-hidden flex flex-col group hover:border-red-600/50 hover:bg-zinc-900/60 transition-all duration-300"
            >
              {/* Card Image */}
              <div className="relative h-56 sm:h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800/80 px-3 py-1 rounded-full text-xs font-semibold text-zinc-300">
                  {service.tag}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="bg-zinc-950 border border-zinc-800/80 p-2.5 rounded-xl">
                      {service.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-red-500 transition-colors duration-300">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-sm sm:text-base leading-relaxed font-sans mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Card CTA */}
                <a
                  href={getWaLink(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full bg-zinc-950/60 hover:bg-red-600/10 border border-zinc-800 hover:border-red-500/50 backdrop-blur-md text-zinc-300 hover:text-red-500 py-3 px-4 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Tanya Layanan {service.title}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
