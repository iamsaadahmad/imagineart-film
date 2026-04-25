import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { useHlsVideo } from '../hooks/useHlsVideo';

const HLS_SRC = 'https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8';

const STATS = [
  { value: '6', label: 'Professional shot types' },
  { value: '360°', label: 'Camera control' },
  { value: '< 30s', label: 'Per image generated' },
  { value: '100%', label: 'AI-powered pipeline' },
];

export default function Stats() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  useHlsVideo(videoRef, HLS_SRC);

  return (
    <section className="relative overflow-hidden py-32">
      {/* B&W video bg */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{ filter: 'saturate(0)' }}
      />
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none" style={{ height: 200, background: 'linear-gradient(to bottom, #000, transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none" style={{ height: 200, background: 'linear-gradient(to top, #000, transparent)' }} />

      <div className="relative z-20 px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-3xl p-12 md:p-16 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-2">
                <div className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white">{value}</div>
                <div className="text-white/60 font-body font-light text-sm">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
