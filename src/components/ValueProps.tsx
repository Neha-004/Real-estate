import { MapPin, Gavel, Palette, Globe, Headphones, ArrowRight } from 'lucide-react';

const values = [
  {
    icon: MapPin,
    title: 'Local Market Expertise',
    description: 'Deep knowledge of Austin neighborhoods, schools, and market trends that matter most to your investment.',
  },
  {
    icon: Gavel,
    title: 'Negotiation Mastery',
    description: 'Strategic negotiation tactics that have saved clients millions and secured dream homes in competitive markets.',
  },
  {
    icon: Palette,
    title: 'Professional Staging',
    description: 'Complimentary staging consultation and access to professional stagers who showcase your home beautifully.',
  },
  {
    icon: Globe,
    title: 'Global Network',
    description: 'Connected to luxury buyers worldwide through our international real estate network and partnerships.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Always available when you need us. Your success is our priority, day or night.',
  },
];

export function ValueProps() {
  return (
    <section className="py-20 bg-[#F7F7F9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-600">
            Experience that delivers exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-xl p-8 shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#0AA3A3] to-[#098f8f] rounded-full flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#0B2545] mb-4">
                  {value.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {value.description}
                </p>

                <div className="flex items-center text-[#0AA3A3] font-semibold transition-transform duration-300 group-hover:translate-x-2">
                  <span className="mr-2">Learn More</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}

          <div className="bg-gradient-to-br from-[#0B2545] to-[#0e3159] rounded-xl p-8 text-white flex flex-col justify-center items-center text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
            <h3 className="font-serif text-3xl font-bold mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-white/80 mb-6">
              Join hundreds of satisfied clients who trusted us with their real estate journey.
            </p>
            <button className="px-8 py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-lg hover:-translate-y-1">
              Meet the Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
