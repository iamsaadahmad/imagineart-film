import { motion } from 'motion/react';
import { ArrowUpRight, Play } from 'lucide-react';
import BlurText from './BlurText';

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4';

const blurIn = {
  initial: { filter: 'blur(10px)', opacity: 0, y: 20 },
  animate: { filter: 'blur(0px)', opacity: 1, y: 0 },
};

const PARTNERS = ['Character', 'Dialogue', 'Scene', 'B-Roll', 'Scene Jump'];

export default function Hero() {
  return (
    <section
      className="relative overflow-visible"
      style={{ height: 1000 }}
    >
      {/* Background video */}
      <video
        src={HERO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_bg.jpeg"
        className="absolute left-0 w-full h-auto object-contain z-0"
        style={{ top: '20%' }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/5 z-0 pointer-events-none" />

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 z-0 pointer-events-none"
        style={{ height: 300, background: 'linear-gradient(to bottom, transparent, #000)' }}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center text-center px-4"
        style={{ paddingTop: 150 }}
      >
        {/* Badge */}
        <motion.div
          {...blurIn}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
        >
          <div className="liquid-glass rounded-full px-1 py-1 inline-flex items-center gap-2 mb-6">
            <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body">New</span>
            <span className="text-sm text-white/90 font-body pr-3">Introducing ImagineArt Film.</span>
          </div>
        </motion.div>

        {/* Heading */}
        <BlurText
          text="From Imagination to Film"
          delay={100}
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-3xl tracking-[-4px]"
        />

        {/* Subtext */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.8 }}
          className="mt-4 text-sm md:text-base text-white font-body font-light leading-tight max-w-xl"
        >
          Cinematic images. Seamless scenes. Full camera control. Built by AI, directed by you.
          This is filmmaking, wildly reimagined.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 1.1 }}
          className="flex items-center gap-6 mt-6"
        >
          <a
            href="#"
            className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white font-body inline-flex items-center gap-2"
          >
            Start Creating
            <ArrowUpRight size={16} />
          </a>
          <a
            href="#"
            className="text-sm font-medium text-white font-body inline-flex items-center gap-2"
          >
            Watch the Film
            <Play size={14} fill="currentColor" />
          </a>
        </motion.div>

        {/* Partners */}
        <div className="mt-auto pt-16 pb-8 flex flex-col items-center gap-4">
          <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
            Six professional shot types for complete visual storytelling
          </div>
          <div className="flex items-center gap-12 md:gap-16 text-2xl md:text-3xl font-heading italic text-white">
            {PARTNERS.map((p) => <span key={p}>{p}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
