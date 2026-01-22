import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';
import StructuredData from '@/components/seo/StructuredData';
import ContactForm from '@/components/forms/ContactForm';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: 'Contact Us - Vinu Holdings | Get In Touch',
  description: 'Contact Vinu Holdings to discuss investment opportunities, partnerships, or learn more about our services. We\'re here to help.',
};

export default function Contact() {
  return (
    <>
      <StructuredData type="Organization" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
        <Navigation />

        <main id="main-content" className="pt-20 pb-16">
          {/* Contact Section */}
          <section id="contact" className="py-20 relative overflow-hidden">
            {/* Background Image */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url('/images/contact/contact-background.jpg')`
              }}
              role="img"
              aria-label="Contact section background"
            ></div>
            
            {/* Enhanced Dark Overlay for Better Contrast */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-800/60 to-slate-900/70"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Breadcrumbs
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'Contact', href: '/contact' },
                ]}
              />

              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h1>
                <p className="text-xl text-slate-200 max-w-3xl mx-auto">
                  Interested in partnering with us or learning more about our investment opportunities?
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Information Panel - Better Contrast */}
                <div className="bg-slate-900/40 backdrop-blur-md border border-white/20 p-8 rounded-xl shadow-xl">
                  <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-brand-gold rounded mr-4 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <a 
                        href="mailto:info@vinuholdings.com" 
                        className="text-white hover:text-brand-gold transition-colors font-medium"
                      >
                        info@vinuholdings.com
                      </a>
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-brand-gold rounded mr-4 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <a 
                        href="tel:+393278226535" 
                        className="text-white hover:text-brand-gold transition-colors font-medium"
                      >
                        +39 327 822 6535
                      </a>
                    </div>
                    <div className="flex items-center">
                      <div className="w-6 h-6 bg-brand-gold rounded mr-4 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <span className="text-white font-medium">Italy, Europe</span>
                    </div>
                  </div>
                </div>
                
                {/* Form Panel - Better Contrast */}
                <div className="bg-slate-900/40 backdrop-blur-md border border-white/20 p-8 rounded-xl shadow-xl">
                  <ContactForm />
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
