import { Zap, Shield, Laptop, BarChart3, ArrowRight } from "lucide-react";

interface PrecisionEngineeredProps {
  onOpenContact: () => void;
}

export default function PrecisionEngineered({ onOpenContact }: PrecisionEngineeredProps) {
  return (
    <section className="py-24 px-6" id="features">
      <div className="max-w-[1240px] mx-auto">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#15191A] mb-3">
            Precision Engineered
          </h2>
          <p className="text-[#62594F] text-base sm:text-lg font-medium leading-relaxed">
            We've rebuilt the foundations of digital productivity to deliver<br className="hidden sm:inline" />
            unparalleled performance across every dimension.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Card 1: Warp-Speed Performance (Large Horizontal) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-8 sm:p-10 shadow-md border border-white/80 flex flex-col justify-between hover:-translate-y-1 transition-transform relative overflow-hidden group">
            <div className="max-w-md z-10">
              <div className="w-11 h-11 rounded-xl bg-[#FFF1E5] text-[#FF6B00] flex items-center justify-center mb-6 text-xl">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#15191A] mb-3">
                Warp-Speed Performance
              </h3>
              <p className="text-[#62594F] text-base leading-relaxed mb-6">
                Built on a custom architecture, Focus Fox maximizes computational efficiency while keeping you in flow.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-3.5 py-1.5 rounded-full bg-[#ECE6FF] text-[#6A49D8] text-xs font-extrabold tracking-wide">
                  0.01s LATENCY
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[#ECE6FF] text-[#6A49D8] text-xs font-extrabold tracking-wide">
                  GPU ACCELERATED
                </span>
              </div>
            </div>
            <div className="absolute right-6 bottom-6 hidden sm:flex opacity-15 group-hover:opacity-30 group-hover:scale-110 transition-all text-[#FF6B00]">
              <Zap className="w-44 h-44 stroke-[1]" />
            </div>
          </div>

          {/* Card 2: Stealth Security (Dark Card) */}
          <div className="lg:col-span-4 bg-[#15191A] text-white rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div>
              <div className="w-11 h-11 rounded-xl bg-white/10 text-white flex items-center justify-center mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-white mb-3">
                Stealth Security
              </h3>
              <p className="text-[#A3A8AB] text-base leading-relaxed mb-8">
                Your data remains private with next generation encryption.
              </p>
            </div>
            <button
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 font-bold text-sm text-white hover:text-[#FF6B00] transition-colors mt-auto"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 3: Cross-Platform (Small White Card) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 shadow-md border border-white/80 hover:-translate-y-1 transition-transform">
            <div className="w-11 h-11 rounded-xl bg-[#FFF1E5] text-[#FF6B00] flex items-center justify-center mb-6">
              <Laptop className="w-6 h-6" />
            </div>
            <h3 className="font-heading text-2xl font-extrabold text-[#15191A] mb-3">
              Cross-Platform
            </h3>
            <p className="text-[#62594F] text-base leading-relaxed">
              Synchronize your workflow across devices seamlessly.
            </p>
          </div>

          {/* Card 4: Advanced Analytics (Large White Card) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-md border border-white/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:-translate-y-1 transition-transform">
            <div className="max-w-xs">
              <div className="w-11 h-11 rounded-xl bg-[#FFF1E5] text-[#FF6B00] flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-[#15191A] mb-3">
                Advanced Analytics
              </h3>
              <p className="text-[#62594F] text-base leading-relaxed">
                Track your study habits and output with real-time computational insights.
              </p>
            </div>

            {/* Orange Bar Chart Illustration */}
            <div className="w-44 h-28 bg-[#FAF0DF] rounded-2xl p-4 flex items-end justify-between self-center sm:self-auto shrink-0">
              <div className="w-4 h-[45%] bg-[#8C4000] rounded-t-sm hover:h-full hover:bg-[#FF6B00] transition-all cursor-pointer" />
              <div className="w-4 h-[70%] bg-[#8C4000] rounded-t-sm hover:h-full hover:bg-[#FF6B00] transition-all cursor-pointer" />
              <div className="w-4 h-[95%] bg-[#FF6B00] rounded-t-sm hover:h-full transition-all cursor-pointer" />
              <div className="w-4 h-[80%] bg-[#8C4000] rounded-t-sm hover:h-full hover:bg-[#FF6B00] transition-all cursor-pointer" />
              <div className="w-4 h-[60%] bg-[#8C4000] rounded-t-sm hover:h-full hover:bg-[#FF6B00] transition-all cursor-pointer" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
