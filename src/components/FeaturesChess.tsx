import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const ROWS = [
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid1.mp4',
    tag: '01 — Character Action',
    title: 'Character Action.',
    body: 'Capture any character in motion from multiple angles — all within the same consistent environment. Perfect for action sequences, emotional beats, and physical storytelling.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid2.mp4',
    tag: '02 — Dialogue Coverage',
    title: 'Dialogue Coverage.',
    body: 'Shot/reverse shot, over-the-shoulder angles, and emotional close-ups — the full toolkit for natural conversation sequences that feel genuinely cinematic.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid3.mp4',
    tag: '03 — Scene Coverage',
    title: 'Scene Coverage.',
    body: 'Master wide, medium, and insert shots establish complete spatial geography for any location. Give your audience exactly where they are — and why it matters.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid4.mp4',
    tag: '04 — B-Roll Coverage',
    title: 'B-Roll Coverage.',
    body: 'Atmospheric cutaways and environment shots for transitions, mood, and visual variety. The texture that separates good films from great ones.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid6.mp4',
    tag: '05 — Time Jump',
    title: 'Time Jump.',
    body: 'Progress the same environment or character through different times of day, changing seasons, or years of aging. Visualize the passage of time with a single prompt.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid8.mp4',
    tag: '06 — Scene Jump',
    title: 'Scene Jump.',
    body: 'Tell your story from multiple angles within a single scene. Dynamic narrative flow, consistent environments, and zero continuity errors — every time.',
    cta: 'Learn more',
  },
  {
    videoSrc: 'https://cdn-imagine.vyro.ai/imagine-dashboard/video-dashboard/videos/insp-vid9.mp4',
    tag: '07 — Video Production',
    title: 'Full Camera Control.',
    body: 'Transform your image sequences into cinematic video with complete camera angle and movement control. Every shot animated exactly as you direct — zero compromise.',
    cta: 'Start Creating',
  },
];

interface RowProps {
  videoSrc: string;
  tag: string;
  title: string;
  body: string;
  cta: string;
  reverse: boolean;
  index: number;
}

function ChessRow({ videoSrc, tag, title, body, cta, reverse, index }: RowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16`}
    >
      {/* Text side */}
      <div className="flex-1 flex flex-col gap-5">
        <span className="text-white/30 font-body text-xs tracking-widest uppercase">{tag}</span>
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading italic text-white tracking-tight leading-[0.95]">
          {title}
        </h3>
        <p className="text-white/60 font-body font-light text-sm md:text-base leading-relaxed max-w-md">
          {body}
        </p>
        <a
          href="#"
          className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white font-body inline-flex items-center gap-2 self-start"
        >
          {cta}
          <ArrowUpRight size={15} />
        </a>
      </div>

      {/* Video side */}
      <div className="flex-1 liquid-glass rounded-2xl overflow-hidden aspect-video">
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  );
}

export default function FeaturesChess() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="bg-black py-24 md:py-36 px-6">
      <div className="max-w-6xl mx-auto flex flex-col gap-24 md:gap-32">
        {/* Header */}
        <div ref={ref} className="flex flex-col items-center text-center gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body inline-block">
              Capabilities
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]"
          >
            Six Shot Types. One Complete Story.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/50 font-body font-light text-sm md:text-base max-w-xl"
          >
            Professional cinematic coverage — from character close-ups to wide establishing shots — generated from a single concept.
          </motion.p>
        </div>

        {/* Z rows */}
        {ROWS.map((row, i) => (
          <ChessRow key={row.tag} {...row} reverse={i % 2 !== 0} index={i} />
        ))}
      </div>
    </section>
  );
}
