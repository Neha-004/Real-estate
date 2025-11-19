import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How long does it typically take to sell a home in Austin?',
    answer: 'The average home in Austin sells in 32 days, but our listings typically sell 23% faster—around 24-25 days. With our strategic pricing, professional staging, and aggressive marketing, many of our listings receive multiple offers within the first week.',
  },
  {
    question: 'What is your commission structure?',
    answer: 'Our standard commission is competitive with the Austin market. We believe in full transparency and will discuss all costs during our initial consultation. Remember, the best agent isn\'t always the cheapest—our proven results typically net sellers significantly more than discount brokers.',
  },
  {
    question: 'Do you offer professional staging services?',
    answer: 'Yes! We provide complimentary staging consultations for all listings. For properties that need more extensive staging, we have partnerships with top Austin staging companies and can often negotiate discounted rates. Staged homes sell faster and for 5-10% more on average.',
  },
  {
    question: 'What are the typical closing costs for buyers and sellers?',
    answer: 'Sellers typically pay 6-8% of the sale price in closing costs (including commissions), while buyers pay 2-5%. Costs vary based on the property price, loan type, and negotiations. We provide detailed estimates during our consultation so there are no surprises.',
  },
  {
    question: 'How do you determine the right price for my home?',
    answer: 'We conduct a comprehensive Comparative Market Analysis (CMA) examining recent sales of similar homes in your neighborhood, current market conditions, your home\'s unique features, and buyer demand. Our pricing strategy is data-driven and designed to attract multiple offers.',
  },
  {
    question: 'What makes your marketing approach different?',
    answer: 'We use a multi-channel approach including professional photography, drone footage, 3D virtual tours, social media advertising, email campaigns to our buyer database, MLS syndication to 100+ websites, and targeted digital ads. Plus, we host well-promoted open houses and broker tours.',
  },
  {
    question: 'Do I need to make repairs before selling?',
    answer: 'Not necessarily. During our consultation, we\'ll do a walkthrough and advise on which improvements will yield the best ROI. Some repairs are essential, others are optional, and some aren\'t worth the investment. We help you make smart decisions that maximize your net proceeds.',
  },
  {
    question: 'Can you help me buy and sell at the same time?',
    answer: 'Absolutely! This is a common situation and we have strategies to make it seamless—including bridge loans, rent-back agreements, and coordinated closings. We\'ll create a customized plan that minimizes stress and keeps you from having to move twice or pay two mortgages.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#F7F7F9]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#0B2545] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about buying or selling
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left transition-colors duration-300 hover:bg-gray-50"
              >
                <h3 className="font-semibold text-lg text-[#0B2545] pr-4">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-[#0AA3A3] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-white rounded-xl p-8 shadow-md">
          <h3 className="font-serif text-2xl font-bold text-[#0B2545] mb-3">
            Still Have Questions?
          </h3>
          <p className="text-gray-600 mb-6">
            We're here to help. Schedule a no-obligation consultation to discuss your specific situation.
          </p>
          <button className="px-8 py-4 bg-[#0AA3A3] text-white font-semibold rounded-lg transition-all duration-300 hover:bg-[#098f8f] hover:shadow-lg hover:-translate-y-1">
            Schedule a Call
          </button>
        </div>
      </div>
    </section>
  );
}
