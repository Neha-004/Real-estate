import { MapPin, School, Car, TrendingUp, Download } from 'lucide-react';

const neighborhoods = [
  {
    name: 'Westlake Hills',
    image: 'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=600',
    medianPrice: '$1.2M',
    schools: '10/10',
    commute: '15 min to downtown',
    description: 'Prestigious community with top-rated schools and luxury estates overlooking Lake Austin.',
  },
  {
    name: 'Barton Creek',
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=600',
    medianPrice: '$985K',
    schools: '9/10',
    commute: '20 min to downtown',
    description: 'Upscale golf course community with resort-style living and stunning hill country views.',
  },
  {
    name: 'Tarrytown',
    image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=600',
    medianPrice: '$875K',
    schools: '9/10',
    commute: '10 min to downtown',
    description: 'Historic central Austin neighborhood with tree-lined streets and walkable amenities.',
  },
  {
    name: 'Mueller District',
    image: 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=600',
    medianPrice: '$625K',
    schools: '8/10',
    commute: '12 min to downtown',
    description: 'Modern master-planned community with parks, shops, and a vibrant town center.',
  },
];

export function NeighborhoodGuides() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Explore Austin Neighborhoods
          </h2>
          <p className="text-xl text-gray-600">
            Your guide to finding the perfect community
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {neighborhoods.map((neighborhood, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={neighborhood.image}
                  alt={neighborhood.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {neighborhood.name}
                  </h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {neighborhood.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-[#0AA3A3]" />
                    <span className="text-gray-600">Median: </span>
                    <span className="font-semibold text-gray-900">{neighborhood.medianPrice}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <School className="w-4 h-4 text-[#0AA3A3]" />
                    <span className="text-gray-600">Schools: </span>
                    <span className="font-semibold text-gray-900">{neighborhood.schools}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Car className="w-4 h-4 text-[#0AA3A3]" />
                    <span className="text-gray-600">{neighborhood.commute}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <button className="w-full py-2 bg-[#0AA3A3] text-white font-medium rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-md text-sm">
                    View Listings
                  </button>
                  <button className="w-full py-2 bg-white text-[#0AA3A3] border border-[#0AA3A3] font-medium rounded-lg transition-all duration-300 hover:bg-[#0AA3A3]/10 text-sm flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download Guide
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#0B2545] to-[#0e3159] rounded-2xl p-8 md:p-12 text-white">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-12 h-12 text-[#C9A14A] flex-shrink-0" />
              <div>
                <h3 className="font-serif text-3xl font-bold mb-2">
                  Not Sure Which Neighborhood is Right?
                </h3>
                <p className="text-white/80 text-lg">
                  Schedule a personalized neighborhood tour and discover your perfect Austin community.
                </p>
              </div>
            </div>
            <button className="flex-shrink-0 px-8 py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-xl hover:-translate-y-1 whitespace-nowrap">
              Book a Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
