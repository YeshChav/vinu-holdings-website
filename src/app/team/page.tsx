import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';
import StructuredData from '@/components/seo/StructuredData';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata = {
  title: 'Our Team - Vinu Holdings | Leadership & Expertise',
  description: 'Meet the leadership team at Vinu Holdings. Learn about our experienced professionals dedicated to creating lasting value through strategic investments.',
};

export default function Team() {
  const teamMembers = [
    {
      name: 'Founder',
      role: 'Chief Executive Officer',
      bio: 'Visionary leader with extensive experience in strategic investments and business development. Committed to building enduring value and sustainable growth.',
      image: '/images/team/founder.jpg',
    },
    // Add more team members as needed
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
                { label: 'Team', href: '/team' },
              ]}
            />

            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-ink-heading mb-4">
                Our Team
              </h1>
              <p className="text-xl text-ink-body max-w-3xl mx-auto">
                Meet the experienced professionals driving Vinu Holdings&apos; success through strategic vision and operational excellence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="aspect-square w-full mb-4 rounded-lg overflow-hidden">
                    <div
                      className="w-full h-full bg-cover bg-center bg-no-repeat"
                      style={{
                        backgroundImage: `url('${member.image}')`,
                      }}
                      role="img"
                      aria-label={`${member.name} portrait`}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-ink-heading mb-2">
                    {member.name}
                  </h3>
                  <p className="text-brand-blue font-medium mb-4">{member.role}</p>
                  <p className="text-ink-body">{member.bio}</p>
                </div>
              ))}
            </div>

            <div className="bg-brand-blue/10 rounded-xl p-8 border border-brand-blue/20 text-center">
              <h2 className="text-2xl font-bold text-ink-heading mb-4">
                Join Our Team
              </h2>
              <p className="text-ink-body mb-6">
                We&apos;re always looking for talented individuals who share our passion for creating lasting value.
              </p>
              <Link
                href="/#contact"
                className="inline-block bg-brand-blue text-white hover:bg-blue-900 focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-6 py-3 font-medium shadow-md hover:shadow-lg transition-all duration-300"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
