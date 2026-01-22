import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';
import StructuredData from '@/components/seo/StructuredData';
import Breadcrumbs from '@/components/ui/Breadcrumbs';
import CheckBadge from '@/components/ui/CheckBadge';

export const metadata = {
  title: 'Case Studies - Vinu Holdings | Investment Success Stories',
  description: 'Explore successful investment case studies from Vinu Holdings. Learn about our strategic approach and the value we create.',
};

export default function CaseStudies() {
  const caseStudies = [
    {
      title: 'Equity Investment Success',
      category: 'Equity Investments',
      description: 'Strategic investment in a publicly traded company with strong fundamentals and growth potential.',
      results: [
        'Significant portfolio value appreciation',
        'Long-term sustainable returns',
        'Strong management partnership',
      ],
      image: '/images/charts/portfolio-performance.jpg',
    },
    {
      title: 'Real Estate Development',
      category: 'Real Estate',
      description: 'Successful development of cash-flow generative properties in prime locations.',
      results: [
        'High occupancy rates',
        'Consistent rental income',
        'Property value appreciation',
      ],
      image: '/images/real-estate/property-portfolio.jpg',
    },
    {
      title: 'Café Venture Expansion',
      category: 'Ventures',
      description: 'Strategic expansion into the Italian café market with premium locations and authentic experiences.',
      results: [
        'Multiple successful locations',
        'Strong customer loyalty',
        'Community engagement',
      ],
      image: '/images/ventures/cafe-interior.jpg',
    },
  ];

  return (
    <>
      <StructuredData type="Organization" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
        <Navigation />

        <main id="main-content" className="pt-20 pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Case Studies', href: '/case-studies' },
              ]}
            />

            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-ink-heading mb-4">
                Case Studies
              </h1>
              <p className="text-xl text-ink-body max-w-3xl mx-auto">
                Explore our successful investment stories and learn how we create lasting value across different sectors.
              </p>
            </div>

            <div className="space-y-12">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="relative h-64 lg:h-full min-h-[300px]">
                      <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{
                          backgroundImage: `url('${study.image}')`,
                        }}
                        role="img"
                        aria-label={`${study.title} case study image`}
                      />
                    </div>
                    <div className="p-8">
                      <span className="inline-block px-3 py-1 bg-brand-blue/10 text-brand-blue rounded-full text-sm font-medium mb-4">
                        {study.category}
                      </span>
                      <h2 className="text-3xl font-bold text-ink-heading mb-4">
                        {study.title}
                      </h2>
                      <p className="text-ink-body mb-6 leading-relaxed">
                        {study.description}
                      </p>
                      <div className="space-y-3">
                        <h3 className="font-semibold text-ink-heading">Key Results:</h3>
                        {study.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="flex items-start">
                            <CheckBadge className="mt-1 mr-3 flex-shrink-0" />
                            <span className="text-ink-body">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-brand-blue/10 rounded-xl p-8 border border-brand-blue/20 text-center">
              <h2 className="text-2xl font-bold text-ink-heading mb-4">
                Interested in Learning More?
              </h2>
              <p className="text-ink-body mb-6">
                Contact us to discuss potential investment opportunities or partnerships.
              </p>
              <Link
                href="/#contact"
                className="inline-block bg-brand-blue text-white hover:bg-blue-900 focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-6 py-3 font-medium shadow-md hover:shadow-lg transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
