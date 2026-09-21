import { X, Play } from "lucide-react";

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#15191A]/70 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="bg-[#FAF0DF] rounded-[28px] p-4 w-full max-w-3xl relative shadow-2xl border border-white/60 overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/70 flex items-center justify-center text-[#15191A] hover:bg-white transition-all shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full h-[400px] rounded-2xl overflow-hidden bg-black flex items-center justify-center group cursor-pointer">
          <img
            src="/image 2.png"
            alt="FocusFox Demo Video Background"
            className="w-full h-full object-cover opacity-60 group-hover:opacity-50 transition-opacity"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white">
            <div className="w-16 h-16 rounded-full bg-[#FF6B00] text-white flex items-center justify-center shadow-lg shadow-[#FF6B00]/40 group-hover:scale-110 transition-transform mb-4">
              <Play className="w-8 h-8 fill-current ml-1" />
            </div>
            <h4 className="font-heading text-2xl font-extrabold mb-1">
              FocusFox 2.5 Walkthrough
            </h4>
            <p className="text-sm text-white/80 max-w-md font-medium">
              Interactive 2-minute overview of military-grade security, desktop orchestration, and flow mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
