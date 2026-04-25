import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useHlsVideo } from '../hooks/useHlsVideo';

const HLS_SRC = 'https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8';

export default function StartSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useHlsVideo(videoRef, HLS_SRC);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 600 }}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* Top fade */}
      <div
        className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
        style={{ height: 200, background: 'linear-gradient(to bottom, #000, transparent)' }}
      />
      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
        style={{ height: 200, background: 'linear-gradient(to top, #000, transparent)' }}
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-6 py-32 gap-6" style={{ minHeight: 600 }}>
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body">
          How It Works
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] max-w-xl">
          You imagine it. We film it.
        </h2>

        <p className="text-white/60 font-body font-light text-sm md:text-base max-w-md">
          Share your vision. Our AI generates the images, builds the scenes, and produces the video.
          All in minutes, not months.
        </p>

        <a
          href="#"
          className="liquid-glass-strong rounded-full px-6 py-3 text-white text-sm font-medium font-body inline-flex items-center gap-2"
        >
          Start Creating
          <ArrowUpRight size={16} />
        </a>
      </div>
    </section>
  );
}
