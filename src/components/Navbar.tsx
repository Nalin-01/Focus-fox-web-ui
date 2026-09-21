import { useState, useEffect } from "react";
import { Menu, X, Sparkles } from "lucide-react";

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  
  // Loading states: "island" (compact island) -> "expanding" (elongating into nav) -> "done"
  const [loadingPhase, setLoadingPhase] = useState<"island" | "expanding" | "done">("island");

  useEffect(() => {
    // 1. Hold compact island for 1.2s
    const expandTimer = setTimeout(() => {
      setLoadingPhase("expanding");
    }, 1200);

    // 2. Finish elongation & reveal page content at 2.1s
    const doneTimer = setTimeout(() => {
      setLoadingPhase("done");
    }, 2100);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(doneTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isIsland = loadingPhase === "island";
  const isExpanding = loadingPhase === "expanding";
  const isDone = loadingPhase === "done";

  return (
    <>
      {/* Full screen loading backdrop that fades out as island elongates */}
      <div
        className={`fixed inset-0 bg-[#F6DFB8] z-[150] transition-opacity duration-700 pointer-events-none ${
          isDone ? "opacity-0" : "opacity-100"
        }`}
      />

      <header className="fixed top-0 left-0 w-full z-[200] py-4 px-6 flex justify-center pointer-events-none">
        
        {/* Dynamic Island / Nav Bar Container */}
        <nav
          className={`pointer-events-auto relative flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden ${
            isIsland
              ? "w-44 h-12 bg-[#15191A] text-white rounded-full px-3.5 shadow-2xl ring-2 ring-white/10"
              : isExpanding
              ? "w-full max-w-[1240px] h-16 bg-[#15191A] text-white rounded-full px-6 shadow-2xl"
              : scrolled
              ? "w-full max-w-[1240px] h-16 bg-[#F6DFB8]/90 text-[#15191A] rounded-full px-6 backdrop-blur-xl shadow-lg border border-white/40"
              : "w-full max-w-[1240px] h-16 bg-[#F6DFB8]/70 text-[#15191A] rounded-full px-6 backdrop-blur-md border border-white/40"
          }`}
        >
          {/* Left Brand Logo & Compact Loader */}
          <a href="#" className="flex items-center gap-2.5 font-heading text-lg font-extrabold shrink-0 z-10">
            <img
              src="/Focus Fox Core Illustration.png"
              alt="FocusFox Logo"
              className={`object-contain transition-all duration-500 ${
                isIsland ? "w-7 h-7 scale-110" : "w-8 h-8"
              }`}
            />
            <span className={`transition-opacity duration-300 ${isIsland ? "text-white" : ""}`}>
              FocusFox
            </span>
          </a>

          {/* Compact Island Loading Indicator (Only visible during island phase) */}
          {isIsland && (
            <div className="flex items-center gap-2 z-10 animate-in fade-in duration-300">
              <span className="w-2 h-2 rounded-full bg-[#FF6B00] animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-[#A88CFF] animate-spin" />
            </div>
          )}

          {/* Expanded Navigation Links (Fades in as Island Elongates) */}
          <ul
            className={`hidden md:flex items-center gap-9 text-sm font-semibold transition-all duration-500 delay-150 ${
              isIsland
                ? "opacity-0 translate-y-4 pointer-events-none"
                : "opacity-100 translate-y-0"
            }`}
          >
            <li>
              <a href="#features" className="hover:text-[#FF6B00] transition-colors">
                Features
              </a>
            </li>
            <li>
              <a href="#showcase" className="hover:text-[#FF6B00] transition-colors">
                Showcase
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-[#FF6B00] transition-colors">
                About
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-[#FF6B00] transition-colors">
                Pricing
              </a>
            </li>
          </ul>

          {/* Right Action Button / Mobile Toggle (Fades in during expansion) */}
          <div
            className={`transition-all duration-500 delay-200 ${
              isIsland ? "opacity-0 pointer-events-none" : "opacity-100"
            }`}
          >
            <div className="hidden md:flex items-center">
              <button
                onClick={onOpenContact}
                className={`px-5 py-2.5 rounded-full text-sm font-bold shadow-md hover:-translate-y-0.5 transition-all ${
                  isIsland || isExpanding
                    ? "bg-[#FF6B00] text-white hover:bg-[#E56000]"
                    : "bg-[#15191A] text-white hover:bg-[#2D3335]"
                }`}
              >
                Contact Us
              </button>
            </div>

            <button
              onClick={() => setDrawerOpen(true)}
              className="md:hidden p-1"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </nav>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-y-0 right-0 w-72 bg-[#F6DFB8] z-[300] p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 font-heading text-lg font-extrabold text-[#15191A]">
              <img src="/Focus Fox Core Illustration.png" alt="FocusFox" className="w-7 h-7 object-contain" />
              <span>FocusFox</span>
            </div>
            <button onClick={() => setDrawerOpen(false)} aria-label="Close menu">
              <X className="w-6 h-6 text-[#15191A]" />
            </button>
          </div>
          <ul className="flex flex-col gap-6 text-lg font-bold text-[#15191A]">
            <li>
              <a href="#features" onClick={() => setDrawerOpen(false)}>
                Features
              </a>
            </li>
            <li>
              <a href="#showcase" onClick={() => setDrawerOpen(false)}>
                Showcase
              </a>
            </li>
            <li>
              <a href="#about" onClick={() => setDrawerOpen(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#pricing" onClick={() => setDrawerOpen(false)}>
                Pricing
              </a>
            </li>
          </ul>
        </div>
        <button
          onClick={() => {
            setDrawerOpen(false);
            onOpenContact();
          }}
          className="w-full bg-[#15191A] text-white py-3.5 rounded-full font-bold shadow-lg"
        >
          Contact Us
        </button>
      </div>
    </>
  );
}
