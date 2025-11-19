import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Michael & Jennifer Rodriguez',
    location: 'Westlake Hills',
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: "Sarah helped us find our dream home in a competitive market. Her knowledge of the Westlake area was incredible, and she negotiated $45K off the asking price. We couldn't be happier!",
    result: 'Purchased $875K home, saved $45K',
  },
  {
    id: 2,
    name: 'David Chen',
    location: 'Barton Creek',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'As first-time homebuyers, we were nervous about the process. Sarah made everything easy to understand and was available 24/7. We closed in just 28 days!',
    result: 'First-time buyer success',
  },
  {
    id: 3,
    name: 'Amanda & Robert Thompson',
    location: 'Tarrytown',
    image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'Our home sold in just 5 days for $30K over asking! Sarah\'s staging advice and marketing strategy were phenomenal. She truly delivered on her promise.',
    result: 'Sold in 5 days, $30K over asking',
  },
  {
    id: 4,
    name: 'Lisa Martinez',
    location: 'Mueller District',
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    text: 'After working with another agent for months with no success, Sarah listed our property and had multiple offers within a week. Her expertise made all the difference.',
    result: 'Multiple offers in 1 week',
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 bg-[#F7F7F9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Client Success Stories
          </h2>
          <p className="text-xl text-gray-600">
            Real results from real families
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-auto">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <Quote className="w-12 h-12 text-white/80" />
                </div>
              </div>

              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex gap-1 mb-4">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#C9A14A] fill-[#C9A14A]" />
                  ))}
                </div>

                <p className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                  "{current.text}"
                </p>

                <div className="mb-4">
                  <h4 className="font-serif text-2xl font-bold text-[#0B2545] mb-1">
                    {current.name}
                  </h4>
                  <p className="text-gray-600">{current.location}</p>
                </div>

                <div className="inline-block px-4 py-2 bg-[#0AA3A3]/10 text-[#0AA3A3] rounded-lg text-sm font-semibold">
                  {current.result}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-[#0B2545] hover:text-white hover:shadow-xl hover:-translate-y-1"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'bg-[#0AA3A3] w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-[#0B2545] hover:text-white hover:shadow-xl hover:-translate-y-1"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="font-serif text-4xl font-bold text-[#0AA3A3] mb-2">98%</div>
            <p className="text-gray-600 font-medium">Client Satisfaction Rate</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="font-serif text-4xl font-bold text-[#0AA3A3] mb-2">5.0</div>
            <p className="text-gray-600 font-medium">Average Google Review</p>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="font-serif text-4xl font-bold text-[#0AA3A3] mb-2">89%</div>
            <p className="text-gray-600 font-medium">Repeat & Referral Business</p>
          </div>
        </div>
      </div>
    </section>
  );
}
