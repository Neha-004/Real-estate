import { Home, Search, TrendingUp, Bell } from 'lucide-react';

export function ConversionFunnels() {
  return (
    <section className="py-20 bg-gradient-to-br from-[#0B2545] to-[#0e3159]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Ready to Make Your Move?
          </h2>
          <p className="text-xl text-white/80">
            Whether buying or selling, we're here to guide you every step of the way
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0AA3A3] to-[#098f8f] rounded-full flex items-center justify-center">
                <Home className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold text-[#0B2545]">For Sellers</h3>
                <p className="text-gray-600">Get your free home valuation</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#0AA3A3]/10 rounded-full flex items-center justify-center text-[#0AA3A3] font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Professional Market Analysis</h4>
                  <p className="text-sm text-gray-600">Get an accurate valuation based on recent sales and market trends</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#0AA3A3]/10 rounded-full flex items-center justify-center text-[#0AA3A3] font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Strategic Marketing Plan</h4>
                  <p className="text-sm text-gray-600">Custom marketing strategy to attract qualified buyers</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#0AA3A3]/10 rounded-full flex items-center justify-center text-[#0AA3A3] font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Smooth Closing Process</h4>
                  <p className="text-sm text-gray-600">Expert guidance from listing to closing, typically 30-45 days</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Property Address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <button className="w-full py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Get Free Home Valuation
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              No obligation. Your information is kept confidential.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C9A14A] to-[#b8903d] rounded-full flex items-center justify-center">
                <Search className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-serif text-3xl font-bold text-[#0B2545]">For Buyers</h3>
                <p className="text-gray-600">Never miss your dream home</p>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#C9A14A]/10 rounded-full flex items-center justify-center text-[#C9A14A] font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Instant New Listing Alerts</h4>
                  <p className="text-sm text-gray-600">Be the first to know when properties matching your criteria hit the market</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#C9A14A]/10 rounded-full flex items-center justify-center text-[#C9A14A] font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Exclusive Off-Market Access</h4>
                  <p className="text-sm text-gray-600">Get early access to properties before they're publicly listed</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-[#C9A14A]/10 rounded-full flex items-center justify-center text-[#C9A14A] font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">Personalized Home Tours</h4>
                  <p className="text-sm text-gray-600">Schedule private showings with expert insights on each property</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all"
              />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0AA3A3] focus:border-transparent outline-none transition-all appearance-none bg-white">
                <option>Preferred Neighborhoods</option>
                <option>Westlake Hills</option>
                <option>Barton Creek</option>
                <option>Tarrytown</option>
                <option>Mueller District</option>
              </select>
              <button className="w-full py-4 bg-[#C9A14A] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#b8903d] hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
                <Bell className="w-5 h-5" />
                Get New Listings Alerts
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              Unsubscribe anytime. Your preferences are saved and secure.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
