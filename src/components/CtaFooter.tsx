import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useHlsVideo } from '../hooks/useHlsVideo';

const HLS_SRC = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8';

export default function CtaFooter() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  useHlsVideo(videoRef, HLS_SRC);

  return (
    <section className="relative overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none" style={{ height: 200, background: 'linear-gradient(to bottom, #000, transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none" style={{ height: 200, background: 'linear-gradient(to top, #000, transparent)' }} />

      {/* CTA Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 py-40 gap-6" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.85] max-w-2xl"
        >
          Your film starts here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/70 font-body font-light text-sm md:text-base max-w-md"
        >
          Start generating cinematic images today. Six shot types, full camera control, zero experience needed.
          Just imagination.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          <a
            href="#"
            className="liquid-glass-strong rounded-full px-6 py-3 text-white text-sm font-medium font-body inline-flex items-center gap-2"
          >
            Start Creating
            <ArrowUpRight size={16} />
          </a>
          <a
            href="#"
            className="bg-white text-black rounded-full px-6 py-3 text-sm font-medium font-body"
          >
            Watch Demo
          </a>
        </motion.div>

        {/* Footer bar */}
        <div className="mt-32 pt-8 border-t border-white/10 w-full max-w-5xl flex items-center justify-between flex-wrap gap-4">
          <span className="text-white/40 text-xs font-body">© 2026 ImagineArt Film. All rights reserved.</span>
          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Contact'].map((l) => (
              <a key={l} href="#" className="text-white/40 text-xs font-body hover:text-white/70 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
