import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';
import StructuredData from '@/components/seo/StructuredData';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: 'FAQ - Vinu Holdings | Frequently Asked Questions',
  description: 'Frequently asked questions about Vinu Holdings, our investment strategies, services, and how to get started.',
};

export default function FAQ() {
  const faqs = [
    {
      question: 'What is Vinu Holdings?',
      answer: 'Vinu Holdings is a diversified investment company focused on public markets, private equity, and real estate opportunities. We build enduring value through strategic investments and innovation.',
    },
    {
      question: 'What types of investments does Vinu Holdings focus on?',
      answer: 'We focus on three core areas: Equity Investments in publicly traded companies, Ventures including café and lifestyle brands, and Real Estate development and cash-flow properties.',
    },
    {
      question: 'How can I partner with Vinu Holdings?',
      answer: 'We welcome partnership opportunities. Please contact us through our contact form or email info@vinuholdings.com to discuss potential collaborations.',
    },
    {
      question: 'Where is Vinu Holdings located?',
      answer: 'Vinu Holdings is based in Italy, Europe. We operate across multiple markets and regions.',
    },
    {
      question: 'What is your investment philosophy?',
      answer: 'We believe in long-term value creation, disciplined investing, and building businesses that create lasting value. Our approach combines traditional investment wisdom with modern market opportunities.',
    },
    {
      question: 'How do you select investment opportunities?',
      answer: 'Our process involves comprehensive market research, thorough due diligence, and strategic portfolio integration. We focus on high-performing, cash-flow generative businesses with excellent management and growth potential.',
    },
    {
      question: 'Do you accept external investors?',
      answer: 'For information about investment opportunities, please contact us directly. We evaluate each opportunity on a case-by-case basis.',
    },
    {
      question: 'What makes Vinu Holdings different?',
      answer: 'We combine strategic vision with operational excellence, focusing on sustainable growth and community impact. Our diversified approach allows us to create value across multiple sectors while maintaining disciplined risk management.',
    },
  ];

  // FAQ structured data
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <StructuredData type="Organization" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
        <Navigation />

        <main id="main-content" className="pt-20 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'FAQ', href: '/faq' },
              ]}
            />

            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-ink-heading mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-ink-body max-w-2xl mx-auto">
                Find answers to common questions about Vinu Holdings, our services, and investment opportunities.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <summary className="font-semibold text-lg text-ink-heading cursor-pointer list-none flex items-center justify-between">
                    <span>{faq.question}</span>
                    <svg
                      className="w-5 h-5 text-brand-blue transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <p className="mt-4 text-ink-body leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>

            <div className="mt-12 p-6 bg-brand-blue/10 rounded-xl border border-brand-blue/20">
              <h2 className="text-2xl font-bold text-ink-heading mb-4">
                Still have questions?
              </h2>
              <p className="text-ink-body mb-4">
                Can&apos;t find the answer you&apos;re looking for? Please get in touch with our team.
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
