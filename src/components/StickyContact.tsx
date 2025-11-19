import { useState, useEffect } from 'react';
import { Phone, MessageSquare, Calendar, X } from 'lucide-react';

export function StickyContact() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        className={`fixed bottom-6 right-6 z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <div className="flex flex-col gap-3 items-end">
          {isExpanded && (
            <div className="bg-white rounded-2xl shadow-2xl p-4 animate-slideUp">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#0B2545]">Quick Contact</h3>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-2">
                <a
                  href="tel:5125550100"
                  className="flex items-center gap-3 px-4 py-3 bg-[#0AA3A3] text-white rounded-lg hover:bg-[#098f8f] transition-colors duration-300"
                >
                  <Phone className="w-5 h-5" />
                  <span className="font-medium">(512) 555-0100</span>
                </a>
                <button className="flex items-center gap-3 px-4 py-3 bg-[#0B2545] text-white rounded-lg hover:bg-[#0e3159] transition-colors duration-300 w-full">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Schedule Call</span>
                </button>
                <button className="flex items-center gap-3 px-4 py-3 bg-white border-2 border-[#0AA3A3] text-[#0AA3A3] rounded-lg hover:bg-[#0AA3A3]/10 transition-colors duration-300 w-full">
                  <MessageSquare className="w-5 h-5" />
                  <span className="font-medium">Live Chat</span>
                </button>
              </div>
            </div>
          )}

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-16 h-16 bg-[#0AA3A3] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-[#098f8f] hover:shadow-3xl"
          >
            {isExpanded ? (
              <X className="w-7 h-7" />
            ) : (
              <Phone className="w-7 h-7" />
            )}
          </button>
        </div>
      </div>

      <div className="md:hidden">
        <div
          className={`fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl z-50 transition-all duration-300 ${
            isVisible ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="grid grid-cols-3 gap-2 p-3">
            <a
              href="tel:5125550100"
              className="flex flex-col items-center justify-center py-3 bg-[#0AA3A3] text-white rounded-lg active:scale-95 transition-transform"
            >
              <Phone className="w-6 h-6 mb-1" />
              <span className="text-xs font-semibold">Call</span>
            </a>
            <button className="flex flex-col items-center justify-center py-3 bg-[#0B2545] text-white rounded-lg active:scale-95 transition-transform">
              <Calendar className="w-6 h-6 mb-1" />
              <span className="text-xs font-semibold">Schedule</span>
            </button>
            <button className="flex flex-col items-center justify-center py-3 bg-[#C9A14A] text-white rounded-lg active:scale-95 transition-transform">
              <MessageSquare className="w-6 h-6 mb-1" />
              <span className="text-xs font-semibold">Chat</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
