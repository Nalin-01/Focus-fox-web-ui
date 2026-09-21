interface CTASectionProps {
  onOpenContact: () => void;
}

export default function CTASection({ onOpenContact }: CTASectionProps) {
  return (
    <section className="py-16 px-6" id="pricing">
      <div className="max-w-[1240px] mx-auto">
        <div className="bg-[#15191A] text-white rounded-[36px] px-8 py-20 text-center shadow-2xl relative overflow-hidden">
          
          {/* Subtle Orange Glow Backdrop */}
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-radial from-[#FF6B00]/20 to-transparent pointer-events-none blur-3xl" />

          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 relative z-10">
            Ready to find your Focus Fox?
          </h2>
          
          <p className="text-[#A3A8AB] text-base sm:text-lg font-medium leading-relaxed max-w-xl mx-auto mb-10 relative z-10">
            Join 50,000+ professionals who have upgraded<br className="hidden sm:inline" />
            their digital consciousness with Focus Fox.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <button
              onClick={onOpenContact}
              className="w-full sm:w-auto bg-[#FF6B00] text-white px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-[#FF6B00]/30 hover:bg-[#E56000] hover:-translate-y-0.5 transition-all"
            >
              Choose Free Account
            </button>
            <button
              onClick={onOpenContact}
              className="w-full sm:w-auto bg-white text-[#15191A] px-8 py-4 rounded-full font-bold text-base hover:bg-[#F4F4F4] hover:-translate-y-0.5 transition-all"
            >
              Explore Enterprise
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
