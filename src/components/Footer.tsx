import { Twitter, Github, Linkedin, Disc as Discord } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#EEDCBE] pt-20 pb-10 px-6 border-t border-black/5">
      <div className="max-w-[1240px] mx-auto">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 font-heading text-xl font-extrabold text-[#15191A] mb-4">
              <img src="/Focus Fox Core Illustration.png" alt="FocusFox Logo" className="w-8 h-8 object-contain" />
              <span>FocusFox</span>
            </a>
            <p className="text-[#62594F] text-sm leading-relaxed mb-6 max-w-sm">
              Built on a custom foundation,<br />
              Focus Fox combines productivity,<br />
              intelligence, and privacy.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center text-[#15191A] hover:bg-[#15191A] hover:text-white transition-all" aria-label="Twitter/X">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center text-[#15191A] hover:bg-[#15191A] hover:text-white transition-all" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center text-[#15191A] hover:bg-[#15191A] hover:text-white transition-all" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/60 flex items-center justify-center text-[#15191A] hover:bg-[#15191A] hover:text-white transition-all" aria-label="Discord">
                <Discord className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-heading text-sm font-extrabold text-[#15191A] mb-5">Product</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#62594F] font-medium">
              <li><a href="#features" className="hover:text-[#FF6B00] transition-colors">Features</a></li>
              <li><a href="#showcase" className="hover:text-[#FF6B00] transition-colors">Showcase</a></li>
              <li><a href="#pricing" className="hover:text-[#FF6B00] transition-colors">Pricing</a></li>
              <li><a href="#about" className="hover:text-[#FF6B00] transition-colors">Desktop App</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading text-sm font-extrabold text-[#15191A] mb-5">Company</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#62594F] font-medium">
              <li><a href="#about" className="hover:text-[#FF6B00] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-heading text-sm font-extrabold text-[#15191A] mb-5">Connect</h4>
            <ul className="flex flex-col gap-3 text-sm text-[#62594F] font-medium">
              <li>
                <a href="mailto:hello@focusfox.io" className="font-semibold text-[#15191A] hover:text-[#FF6B00] transition-colors">
                  hello@focusfox.io
                </a>
              </li>
              <li className="mt-2">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/15 text-green-700 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  All systems operational
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-black/5 text-center text-xs font-medium text-[#62594F]">
          &copy; 2026 Focus Fox Technologies. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
