import { useState } from "react";
import { X, Check } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 1500);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-[#15191A]/60 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-200">
      <div className="bg-[#F6DFB8] rounded-[32px] p-8 sm:p-10 w-full max-w-md relative shadow-2xl border border-white/60">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/50 flex items-center justify-center text-[#15191A] hover:bg-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <img src="/Focus Fox Core Illustration.png" alt="FocusFox" className="w-12 h-12 mx-auto mb-3 object-contain" />
          <h3 className="font-heading text-2xl font-extrabold text-[#15191A] mb-1">
            Get in touch with FocusFox
          </h3>
          <p className="text-xs text-[#62594F] font-medium">
            Whether you need enterprise pricing or have feedback, we'd love to chat.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-[#15191A] mb-1">Full Name</label>
            <input
              type="text"
              required
              placeholder="Alex Morgan"
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 text-sm text-[#15191A] outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#15191A] mb-1">Email Address</label>
            <input
              type="email"
              required
              placeholder="alex@company.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 text-sm text-[#15191A] outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#15191A] mb-1">Message</label>
            <textarea
              required
              rows={3}
              placeholder="How can we help your team stay in flow?"
              className="w-full px-4 py-3 rounded-xl bg-white border border-black/10 text-sm text-[#15191A] outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading || submitted}
            className={`w-full py-3.5 rounded-full font-bold text-sm text-white shadow-lg transition-all ${
              submitted
                ? "bg-green-600"
                : "bg-[#FF6B00] hover:bg-[#E56000]"
            }`}
          >
            {loading ? (
              "Sending..."
            ) : submitted ? (
              <span className="flex items-center justify-center gap-2">
                <Check className="w-4 h-4" /> Message Sent!
              </span>
            ) : (
              "Send Message"
            )}
          </button>
        </form>

      </div>
    </div>
  );
}
