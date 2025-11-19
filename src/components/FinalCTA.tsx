import { Calendar, Phone, MessageSquare } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0B2545] via-[#0e3159] to-[#0B2545] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#0AA3A3] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C9A14A] rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Buy or Sell?<br />Let's Talk.
          </h2>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Whether you're looking to buy your dream home or sell for top dollar, we're here to make it happen. Let's start the conversation today.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <button className="group flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-xl">
              <Calendar className="w-10 h-10 text-[#C9A14A] mb-3 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-white font-semibold text-sm">Schedule Meeting</span>
            </button>

            <button className="group flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-xl">
              <Phone className="w-10 h-10 text-[#C9A14A] mb-3 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-white font-semibold text-sm">Call Now</span>
            </button>

            <button className="group flex flex-col items-center justify-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 transition-all duration-300 hover:bg-white/20 hover:scale-105 hover:shadow-xl">
              <MessageSquare className="w-10 h-10 text-[#C9A14A] mb-3 transition-transform duration-300 group-hover:scale-110" />
              <span className="text-white font-semibold text-sm">Live Chat</span>
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
            />
            <textarea
              placeholder="Tell us about your real estate goals..."
              rows={4}
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white placeholder-white/60 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all resize-none"
            ></textarea>
            <button className="w-full py-4 bg-[#0AA3A3] text-white font-bold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-2xl hover:-translate-y-1 text-lg">
              Request a Consultation
            </button>
          </div>

          <p className="text-center text-white/60 text-sm mt-6">
            Confidential and secure. We'll respond within 1 business hour.
          </p>
        </div>

        <div className="mt-12 text-center">
          <p className="text-white/80 text-lg mb-4">Prefer to call directly?</p>
          <a
            href="tel:5125550100"
            className="inline-flex items-center gap-3 text-3xl font-serif font-bold text-[#C9A14A] hover:text-white transition-colors duration-300"
          >
            <Phone className="w-8 h-8" />
            (512) 555-0100
          </a>
        </div>
      </div>
    </section>
  );
}
