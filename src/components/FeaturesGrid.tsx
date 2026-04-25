import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Zap, Palette, BarChart3, Shield } from 'lucide-react';

const CARDS = [
  {
    Icon: Zap,
    title: '< 30 Seconds',
    body: 'From prompt to cinematic image in under 30 seconds. Full scenes with multiple shots in minutes.',
  },
  {
    Icon: Palette,
    title: 'Six Shot Types',
    body: 'Character action, dialogue, scene coverage, b-roll, time jumps, scene progression — complete visual storytelling.',
  },
  {
    Icon: BarChart3,
    title: 'Full Camera Control',
    body: 'Set every angle, movement, and timing. Professional-grade camera direction, powered by AI.',
  },
  {
    Icon: Shield,
    title: 'Model Agnostic',
    body: 'The best AI models work behind the scenes. You see the result, never the complexity.',
  },
];

export default function FeaturesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-black py-24 md:py-36 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block">
              Why ImagineArt Film
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]"
          >
            The difference is everything.
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CARDS.map(({ Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="liquid-glass rounded-2xl p-6 flex flex-col gap-4"
            >
              <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center">
                <Icon size={18} className="text-white" />
              </div>
              <h3 className="text-white font-heading italic text-xl tracking-tight">{title}</h3>
              <p className="text-white/60 font-body font-light text-sm leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
