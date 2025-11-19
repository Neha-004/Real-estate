import { useEffect, useState, useRef } from 'react';
import { TrendingUp, Clock, Home, Zap } from 'lucide-react';

export function MarketSnapshot() {
  const [counts, setCounts] = useState({ price: 0, days: 0, inventory: 0, faster: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const targets = { price: 685, days: 32, inventory: 847, faster: 23 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        price: Math.floor(targets.price * progress),
        days: Math.floor(targets.days * progress),
        inventory: Math.floor(targets.inventory * progress),
        faster: Math.floor(targets.faster * progress),
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setCounts(targets);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Austin Market Snapshot
          </h2>
          <p className="text-xl text-gray-600">
            Real-time data driving smarter decisions
          </p>
          <p className="text-sm text-gray-500 mt-2">As of November 2025</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-[#0B2545] to-[#0e3159] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <TrendingUp className="w-12 h-12 mx-auto mb-4 text-[#C9A14A]" />
            <div className="font-serif text-5xl font-bold mb-2">
              ${counts.price}K
            </div>
            <p className="text-white/80 font-medium">Median Sold Price</p>
          </div>

          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-[#0AA3A3] to-[#098f8f] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <Clock className="w-12 h-12 mx-auto mb-4 text-[#C9A14A]" />
            <div className="font-serif text-5xl font-bold mb-2">
              {counts.days}
            </div>
            <p className="text-white/80 font-medium">Avg Days on Market</p>
          </div>

          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-[#C9A14A] to-[#b8903d] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <Home className="w-12 h-12 mx-auto mb-4 text-white" />
            <div className="font-serif text-5xl font-bold mb-2">
              {counts.inventory}
            </div>
            <p className="text-white/80 font-medium">Active Listings</p>
          </div>

          <div className="text-center p-8 rounded-xl bg-gradient-to-br from-[#111827] to-[#1f2937] text-white shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <Zap className="w-12 h-12 mx-auto mb-4 text-[#C9A14A]" />
            <div className="font-serif text-5xl font-bold mb-2">
              {counts.faster}%
            </div>
            <p className="text-white/80 font-medium">Faster Than Average</p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#0AA3A3]/10 to-[#0B2545]/10 rounded-2xl p-8 border border-[#0AA3A3]/20">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-[#0AA3A3] rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-serif font-bold text-[#0B2545] mb-2">
                We Sell Homes 23% Faster Than Market Average
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Our proven marketing strategies, professional staging services, and extensive network of buyers allow us to move properties faster while securing premium prices for our sellers. Let's get your home sold quickly and for top dollar.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
