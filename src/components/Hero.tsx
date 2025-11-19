import { useEffect, useState } from 'react';
import { Award, TrendingUp, Users } from 'lucide-react';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-75"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          transform: `translateY(${scrollY * 0.5}px) scale(${1 + scrollY * 0.0001})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/90 via-[#0B2545]/70 to-transparent"></div>
      </div>

      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <h1
              className={`font-serif text-5xl md:text-7xl font-bold text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Find Your Next Home With Confidence.
            </h1>

            <p
              className={`text-xl md:text-2xl text-white/90 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              Top-selling agent in Austin. Personalized service. Market-leading results.
            </p>

            <div
              className={`flex flex-col sm:flex-row gap-4 mb-12 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <button className="group relative px-8 py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <span className="relative z-10">Get a Free Home Valuation</span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>

              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border-2 border-white/30 transition-all duration-300 hover:bg-white/20 hover:border-white/50 hover:-translate-y-1">
                Search Listings
              </button>
            </div>

            <div
              className={`flex flex-wrap items-center gap-8 text-white/90 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-[#C9A14A]" />
                <span className="text-sm font-medium">MLS® Member</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#C9A14A]" />
                <span className="text-sm font-medium">15+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[#C9A14A]" />
                <span className="text-sm font-medium">1,200+ Homes Sold</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-1.5 bg-white/70 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
