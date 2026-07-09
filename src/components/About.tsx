import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Eye, Star } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <ShieldCheck className="h-6 w-6 text-red-500" />,
      title: 'Pengerjaan Presisi & Detail',
      desc: 'Setiap goresan, penyok, AC tersumbat, atau dinamo bermasalah ditangani dengan ketelitian ekstrem demi mengembalikan performa orisinal mobil Anda.'
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-red-500" />,
      title: 'Kejujuran Tanpa Kompromi',
      desc: 'Kami menjunjung tinggi integritas. Estimasi biaya transparan, suku cadang asli, dan diagnosa kerusakan yang jujur tanpa dibuat-buat.'
    },
    {
      icon: <Eye className="h-6 w-6 text-red-500" />,
      title: 'Standar Kualitas Premium',
      desc: 'Hanya menggunakan material pilihan berkualitas tinggi—mulai dari cat bodi premium, coating nano-ceramic, hingga suku cadang bersertifikat.'
    },
    {
      icon: <Star className="h-6 w-6 text-red-500" />,
      title: 'Solusi Lengkap Satu Atap',
      desc: 'Dari perbaikan bodi, detailing estetika, pendingin udara, hingga kelistrikan dinamo & central lock, seluruhnya ditangani dalam satu garasi.'
    }
  ];

  return (
    <section id="tentang" className="py-20 md:py-28 bg-zinc-950 border-t border-zinc-800 relative overflow-hidden">
      {/* Decorative metal lights or glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Section subtitle tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-zinc-900/60 border border-zinc-800/80 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-zinc-400 uppercase tracking-wider"
          >
            <span>Mengapa Harus Kenzo Garage?</span>
          </motion.div>

          {/* Majestic, powerful opening statement */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-snug">
              "Di Kenzo Garage, kami tidak sekadar memperbaiki mobil, melainkan memulihkan rasa percaya diri berkendara Anda melalui dedikasi kualitas, kejujuran penuh, dan ketelitian ekstrem di setiap detail pekerjaan."
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-orange-500 mx-auto mt-6 rounded-full" />
          </motion.div>

          {/* Supporting paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Kami percaya bahwa kendaraan premium layak mendapatkan perawatan istimewa. Kami menggabungkan keterampilan teknisi berpengalaman, peralatan modern, dan rasa tanggung jawab yang tinggi untuk memberikan hasil yang melebihi ekspektasi Anda.
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 md:mt-20">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-zinc-900/40 border border-zinc-800/50 p-6 sm:p-8 backdrop-blur-sm group hover:border-red-600/50 transition-all duration-300 rounded-2xl hover:bg-zinc-900/75 cursor-default hover:shadow-lg hover:shadow-red-950/10"
            >
              <div className="bg-zinc-950 border border-zinc-800/80 p-3.5 rounded-xl w-fit group-hover:scale-110 group-hover:border-red-500/30 transition-all duration-300">
                {item.icon}
              </div>
              <h3 className="text-white font-display font-bold text-lg mt-5 group-hover:text-red-400 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-zinc-500 text-sm mt-3 leading-relaxed font-sans">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
