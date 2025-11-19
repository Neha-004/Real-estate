import { Phone, Mail, Award, Star, CheckCircle } from 'lucide-react';

export function AgentProfile() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Real Estate Agent"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-8 -right-8 bg-[#C9A14A] text-white p-6 rounded-xl shadow-xl">
              <div className="text-center">
                <div className="font-serif text-4xl font-bold">1,200+</div>
                <div className="text-sm font-medium mt-1">Homes Sold</div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block px-4 py-2 bg-[#0AA3A3]/10 text-[#0AA3A3] rounded-full text-sm font-semibold mb-4">
              Top Austin Agent
            </div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
              Sarah Mitchell
            </h2>

            <p className="text-xl text-gray-600 mb-6">
              Broker Associate, CRS, ABR
            </p>

            <div className="prose prose-lg text-gray-600 mb-8">
              <p className="leading-relaxed">
                With over 15 years of experience in the Austin real estate market, I've built my reputation on integrity, expertise, and an unwavering commitment to my clients' success. Whether you're buying your first home or selling a luxury estate, I bring market knowledge, negotiation skills, and personalized service to every transaction.
              </p>
              <p className="leading-relaxed mt-4">
                My approach is simple: listen first, strategize second, and execute with precision. I believe in building relationships that last long after the keys are handed over.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-gray-900">Certified Residential Specialist (CRS)</span>
                  <p className="text-sm text-gray-600">Top 3% of agents nationwide</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-gray-900">Accredited Buyer's Representative (ABR)</span>
                  <p className="text-sm text-gray-600">Expert buyer advocacy</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-[#0AA3A3] flex-shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-gray-900">National Association of Realtors®</span>
                  <p className="text-sm text-gray-600">Licensed member since 2008</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 mb-8">
              <div className="flex items-center gap-2 bg-[#F7F7F9] px-4 py-3 rounded-lg">
                <Award className="w-5 h-5 text-[#C9A14A]" />
                <span className="text-sm font-semibold text-gray-900">Zillow Premier Agent</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F7F7F9] px-4 py-3 rounded-lg">
                <Star className="w-5 h-5 text-[#C9A14A] fill-[#C9A14A]" />
                <span className="text-sm font-semibold text-gray-900">5.0 Google Rating</span>
              </div>
              <div className="flex items-center gap-2 bg-[#F7F7F9] px-4 py-3 rounded-lg">
                <Award className="w-5 h-5 text-[#C9A14A]" />
                <span className="text-sm font-semibold text-gray-900">Austin Chamber Member</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-lg hover:-translate-y-1">
                <Phone className="w-5 h-5" />
                <span>(512) 555-0100</span>
              </button>
              <button className="flex items-center justify-center gap-2 px-8 py-4 bg-[#0B2545] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#0e3159] hover:shadow-lg hover:-translate-y-1">
                <Mail className="w-5 h-5" />
                <span>Schedule a Call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
