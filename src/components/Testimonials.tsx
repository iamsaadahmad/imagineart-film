import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

const QUOTES = [
  {
    quote: 'Generated a full scene in minutes — character angles, dialogue shots, the wide master. What would have taken a full shoot day now takes me minutes.',
    name: 'Alex Kim',
    role: 'Director, Drift Films',
  },
  {
    quote: 'The camera control blew me away. I created exactly the coverage I envisioned without a single crew member. This is the future of filmmaking.',
    name: 'Jordan Rivera',
    role: 'Independent Content Creator',
  },
  {
    quote: "Six shot types sounds simple. In practice, it's a complete visual language. ImagineArt Film changed the way I think about telling stories.",
    name: 'Maya Chen',
    role: 'Filmmaker, Wander Studio',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-black py-24 md:py-36 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block">
              What They Say
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]"
          >
            Don't take our word for it.
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUOTES.map(({ quote, name, role }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="liquid-glass rounded-2xl p-8 flex flex-col gap-6"
            >
              <p className="text-white/80 font-body font-light text-sm italic leading-relaxed flex-1">
                &ldquo;{quote}&rdquo;
              </p>
              <div>
                <div className="text-white font-body font-medium text-sm">{name}</div>
                <div className="text-white/50 font-body font-light text-xs mt-0.5">{role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
