import { Play } from "lucide-react";

interface HeroProps {
  onOpenContact: () => void;
  onOpenDemo: () => void;
}

export default function Hero({ onOpenContact, onOpenDemo }: HeroProps) {
  return (
    <section className="pt-36 pb-20 px-6 relative" id="hero">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
        
        {/* Left Content */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#ECE6FF] border border-[#A88CFF]/30 mb-6">
            <span className="text-xs font-extrabold tracking-wider text-[#6A49D8]">
              VERSION 2.5 IS HERE
            </span>
          </div>

          <h1 className="font-heading text-5xl sm:text-6xl lg:text-[64px] font-extrabold leading-[1.08] tracking-tight text-[#15191A] mb-6">
            The Future of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FF8D38]">
              Focus Fox
            </span>
          </h1>

          <p className="text-[#62594F] text-base sm:text-lg font-medium leading-relaxed max-w-lg mb-9">
            Experience the next evolution of digital orchestration.<br className="hidden sm:inline" />
            Focus Fox combines military-grade security with intuitive design<br className="hidden sm:inline" />
            to create the ultimate workspace for modern professionals.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={onOpenContact}
              className="bg-[#FF6B00] text-white px-8 py-3.5 rounded-full font-bold text-base shadow-lg shadow-[#FF6B00]/30 hover:bg-[#E56000] hover:-translate-y-0.5 transition-all"
            >
              Get Started
            </button>
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 border-2 border-[#15191A]/20 bg-transparent text-[#15191A] px-7 py-3.5 rounded-full font-bold text-base hover:bg-white/50 hover:-translate-y-0.5 transition-all"
            >
              <Play className="w-4 h-4 fill-current" /> Watch Demo
            </button>
          </div>
        </div>

        {/* Right Mascot Container */}
        <div className="flex flex-col items-center justify-center relative">
          <div className="w-[300px] h-[300px] sm:w-[320px] sm:h-[320px] bg-[#FAF0DF] rounded-[44px] p-6 flex items-center justify-center shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_20px_40px_rgba(115,80,20,0.08)] border border-white/60 z-10 animate-mascot-float">
            <img
              src="/Focus Fox Core Illustration.png"
              alt="FocusFox Mascot"
              className="w-full h-full object-contain filter drop-shadow-md"
            />
          </div>
          <div className="w-56 h-5 bg-gradient-to-r from-transparent via-[#78551E]/20 to-transparent rounded-full mt-4 blur-sm" />
        </div>

      </div>
    </section>
  );
}
