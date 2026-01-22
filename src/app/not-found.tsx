import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50 flex flex-col">
      <Navigation />
      
      <main className="flex-grow flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl">
          <h1 className="text-9xl font-bold text-brand-blue mb-4">404</h1>
          <h2 className="text-4xl md:text-5xl font-bold text-ink-heading mb-6">
            Page Not Found
          </h2>
          <p className="text-xl text-ink-body mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-brand-blue text-white hover:bg-blue-900 focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-6 py-3 font-medium shadow-md hover:shadow-lg transition-all duration-300"
            >
              Go to Homepage
            </Link>
            <Link
              href="/about"
              className="bg-white text-brand-blue border-2 border-brand-blue hover:bg-brand-blue hover:text-white focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-6 py-3 font-medium shadow-md hover:shadow-lg transition-all duration-300"
            >
              Learn About Us
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-sm text-ink-body mb-4">Popular Pages:</p>
            <nav className="flex flex-wrap justify-center gap-4" aria-label="Popular pages">
              <Link
                href="/equity-investments"
                className="text-brand-blue hover:text-brand-gold underline transition-colors"
              >
                Equity Investments
              </Link>
              <Link
                href="/real-estate"
                className="text-brand-blue hover:text-brand-gold underline transition-colors"
              >
                Real Estate
              </Link>
              <Link
                href="/ventures"
                className="text-brand-blue hover:text-brand-gold underline transition-colors"
              >
                Ventures
              </Link>
              <Link
                href="/#contact"
                className="text-brand-blue hover:text-brand-gold underline transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
