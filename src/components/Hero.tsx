import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-drpepper-maroon px-4 py-20 text-center text-drpepper-cream">
      {/* Background Texture/Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#F5F2ED 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl"
      >
        <span className="mb-4 inline-block rounded-full border border-drpepper-gold/30 bg-drpepper-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-drpepper-gold">
          EST. 1885 • WACO, TEXAS
        </span>
        <h1 className="mb-6 font-heading text-6xl font-black leading-[0.9] md:text-8xl lg:text-9xl">
          THE <span className="text-drpepper-gold">23</span> FLAVOR EXPERIENCE
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg font-light leading-relaxed opacity-90 md:text-xl">
          It's not a cola. It's not a root beer. It's Dr Pepper. A unique blend of 23 flavors that defies categorization and celebrates the bold.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="group relative overflow-hidden rounded-full bg-drpepper-gold px-8 py-4 text-lg font-bold text-drpepper-maroon transition-all hover:scale-105 active:scale-95">
            <span className="relative z-10">DISCOVER YOUR FLAVOR</span>
            <div className="absolute inset-0 -translate-x-full bg-white/20 transition-transform group-hover:translate-x-0"></div>
          </button>
          <button className="rounded-full border-2 border-drpepper-cream/30 px-8 py-4 text-lg font-bold text-drpepper-cream transition-all hover:bg-drpepper-cream hover:text-drpepper-maroon">
            FIND NEARBY
          </button>
        </div>
      </motion.div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-drpepper-gold/20 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-drpepper-maroon-dark/50 blur-3xl"
      />
    </section>
  );
}
