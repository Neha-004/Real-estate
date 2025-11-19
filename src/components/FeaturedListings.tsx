import { useState } from 'react';
import { Bed, Bath, Maximize, Eye, Calendar, Video } from 'lucide-react';

const listings = [
  {
    id: 1,
    image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$875,000',
    address: '2847 Westlake Hills',
    city: 'Austin, TX 78746',
    beds: 4,
    baths: 3,
    sqft: '3,200',
    badges: ['Virtual Tour', 'Open House'],
  },
  {
    id: 2,
    image: 'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$1,250,000',
    address: '5612 Barton Creek Blvd',
    city: 'Austin, TX 78735',
    beds: 5,
    baths: 4,
    sqft: '4,500',
    badges: ['Virtual Tour'],
  },
  {
    id: 3,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$625,000',
    address: '1423 Mueller District',
    city: 'Austin, TX 78723',
    beds: 3,
    baths: 2,
    sqft: '2,400',
    badges: ['Open House'],
  },
  {
    id: 4,
    image: 'https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: '$950,000',
    address: '3305 Tarrytown Loop',
    city: 'Austin, TX 78703',
    beds: 4,
    baths: 3,
    sqft: '3,600',
    badges: ['Virtual Tour'],
  },
];

export function FeaturedListings() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section className="py-20 bg-[#F7F7F9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600">
            Handpicked homes that match your lifestyle
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="group relative bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              onMouseEnter={() => setHoveredId(listing.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.address}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute top-4 left-4 flex gap-2">
                  {listing.badges.map((badge) => (
                    <span
                      key={badge}
                      className="flex items-center gap-1 px-3 py-1 bg-[#0AA3A3] text-white text-xs font-semibold rounded-full backdrop-blur-sm"
                    >
                      {badge === 'Virtual Tour' ? (
                        <Video className="w-3 h-3" />
                      ) : (
                        <Calendar className="w-3 h-3" />
                      )}
                      {badge}
                    </span>
                  ))}
                </div>

                <div
                  className={`absolute inset-0 bg-[#0B2545]/80 flex items-center justify-center transition-opacity duration-300 ${
                    hoveredId === listing.id ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <button className="px-6 py-3 bg-white text-[#0B2545] font-semibold rounded-lg flex items-center gap-2 transition-transform duration-300 hover:scale-105">
                    <Eye className="w-5 h-5" />
                    Quick View
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-baseline justify-between mb-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0B2545]">
                    {listing.price}
                  </h3>
                </div>

                <p className="text-gray-900 font-semibold mb-1">{listing.address}</p>
                <p className="text-gray-600 text-sm mb-4">{listing.city}</p>

                <div className="flex items-center gap-4 text-gray-600 text-sm border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{listing.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{listing.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Maximize className="w-4 h-4" />
                    <span>{listing.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-[#0B2545] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#0e3159] hover:shadow-lg hover:-translate-y-1">
            View All Listings
          </button>
        </div>
      </div>
    </section>
  );
}
