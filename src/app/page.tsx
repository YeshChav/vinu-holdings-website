import Link from 'next/link';
import Navigation from '@/components/layout/Navigation';
import Footer from '@/components/sections/Footer';
import StructuredData from '@/components/seo/StructuredData';
import HeroVideo from '@/components/sections/HeroVideo';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import CheckBadge from '@/components/ui/CheckBadge';
import SkipNavigation from '@/components/ui/SkipNavigation';
import ContactForm from '@/components/forms/ContactForm';
import { NumberedBox, LetterCircle, GoldDot, BlueDot } from '@/components/ui/ListIndicators';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function Home() {
  return (
    <>
      <SkipNavigation />
      <StructuredData type="Organization" />
      <StructuredData type="WebSite" />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 relative overflow-hidden min-h-screen flex items-center" aria-label="Hero section">
        {/* Background Video Sequence */}
        <HeroVideo />
        
        {/* Video Overlay - Removed all tints for clean video background - Updated Dec 19, 2024 */}
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-20">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-brand-gold mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 drop-shadow-lg">
              Building Enduring Value Through<br />
                <span className="text-white bg-gradient-to-r from-blue-300 to-blue-400 bg-clip-text text-transparent">Investments & Innovation</span>
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-white mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 drop-shadow-md">
              Vinu Holdings is a diversified investment company focused on public markets, private ventures, and real estate opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
              <Link 
                href="/case-studies"
                className="bg-brand-blue text-white hover:bg-blue-900 focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-8 py-4 font-semibold shadow-md hover:shadow-lg transition-all duration-300 text-center"
              >
                Explore Our Portfolio
              </Link>
              <Link 
                href="/#contact"
                className="bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/20 focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 focus:outline-none rounded-lg px-8 py-4 font-semibold shadow-md hover:shadow-lg transition-all duration-300 text-center"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-surface-base relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-50 to-gray-100 opacity-30"></div>
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 group hover:scale-105 transition-transform duration-300">
              <div className="text-4xl font-bold text-brand-blue mb-2">6</div>
              <div className="text-ink-heading group-hover:text-brand-gold transition-colors">Months in Business</div>
              <div className="w-16 h-1 bg-brand-blue mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl font-bold text-brand-blue mb-2">To be declared</div>
              <div className="text-ink-heading group-hover:text-brand-gold transition-colors">Assets Under Management</div>
              <div className="w-16 h-1 bg-brand-blue mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <div className="p-6 group hover:scale-105 transition-transform duration-300">
              <AnimatedCounter target={3} className="text-4xl font-bold text-brand-blue mb-2" />
              <div className="text-ink-heading group-hover:text-brand-gold transition-colors">Core Business Areas</div>
              <div className="w-16 h-1 bg-brand-blue mx-auto mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Investments Section */}
      <main id="main-content">
      <section id="investments" className="py-20 relative" aria-label="Investment focus section">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(30,58,138,0.05),transparent_50%)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-ink-heading mb-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">Our Investment Focus</h2>
            <p className="text-base sm:text-lg lg:text-xl text-ink-body max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              We focus on high-performing, cash-flow generative businesses with excellent management and growth potential.
            </p>
          </div>
          
          <ScrollReveal direction="up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Equity Investments Card */}
              <Link href="/equity-investments" className="block group">
                {/* Mobile/Tablet Stacked Layout */}
                <div className="lg:hidden rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200">
                  <div
                    className="h-44 sm:h-52 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/images/investments/equity-investments-bg.jpg')`
                    }}
                    role="img"
                    aria-label="Equity investments background showing financial markets and trading floor"
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      Equity Investments
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Diversified equity investments</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Growth-oriented companies</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Long-term value creation</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Desktop Overlay Layout */}
                <div className="hidden lg:block relative rounded-2xl shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-500">
                  <div className="aspect-[4/3] relative">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                      style={{
                        backgroundImage: `url('/images/investments/equity-investments-bg.jpg')`
                      }}
                      role="img"
                      aria-label="Equity investments background showing financial markets and trading floor"
                    ></div>
                    
                    {/* Darker Gradient Overlay for Better Text Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-slate-900/35 to-slate-900/10 md:from-black/70 md:via-slate-900/50 md:to-slate-900/20"></div>
                    
                    {/* Content - Clean, Professional */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                      {/* Text Background Box for Maximum Readability */}
                      <div className="bg-white text-slate-900 border border-slate-300 shadow-md rounded-lg p-6 md:bg-black/35 md:text-white md:border-white/20">
                        <h3 className="text-2xl md:text-3xl font-bold text-slate-900 md:text-white drop-shadow-sm mb-4 group-hover:text-brand-gold transition-colors">
                          Equity Investments
                        </h3>
                        
                        {/* Simple List with Better Contrast */}
                        <ul className="space-y-2 text-slate-700 md:text-white/90">
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Diversified equity investments</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Growth-oriented companies</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Long-term value creation</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Ventures Card */}
              <Link href="/ventures" className="block group">
                {/* Mobile/Tablet Stacked Layout */}
                <div className="lg:hidden rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200">
                  <div
                    className="h-44 sm:h-52 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/images/investments/ventures-bg.jpg')`
                    }}
                    role="img"
                    aria-label="Ventures background showing emerging businesses and innovation"
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      Ventures
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Emerging businesses</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Innovation & growth</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Strategic partnerships</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Desktop Overlay Layout */}
                <div className="hidden lg:block relative rounded-2xl shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-500">
                  <div className="aspect-[4/3] relative">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                      style={{
                        backgroundImage: `url('/images/investments/ventures-bg.jpg')`
                      }}
                      role="img"
                      aria-label="Ventures background showing emerging businesses and innovation"
                    ></div>
                    
                    {/* Darker Gradient Overlay for Better Text Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-slate-900/35 to-slate-900/10 md:from-black/70 md:via-slate-900/50 md:to-slate-900/20"></div>
                    
                    {/* Content - Clean, Professional */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                      {/* Text Background Box for Maximum Readability */}
                      <div className="bg-white/90 text-ink-heading border border-slate-200 shadow-sm rounded-lg p-6 md:bg-black/35 md:text-white md:border-white/20">
                        <h3 className="text-2xl md:text-3xl font-bold text-ink-heading md:text-white drop-shadow-sm mb-4 group-hover:text-brand-gold transition-colors">
                          Ventures
                        </h3>
                        
                        {/* Simple List with Better Contrast */}
                        <ul className="space-y-2 text-ink-body md:text-white/90">
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Emerging businesses</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Innovation & growth</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Strategic partnerships</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
              
              {/* Real Estate Card */}
              <Link href="/real-estate" className="block group">
                {/* Mobile/Tablet Stacked Layout */}
                <div className="lg:hidden rounded-2xl overflow-hidden bg-white shadow-xl border border-slate-200">
                  <div
                    className="h-44 sm:h-52 bg-cover bg-center"
                    style={{
                      backgroundImage: `url('/images/investments/real-estate-bg.jpg')`
                    }}
                    role="img"
                    aria-label="Real estate background showing property development and buildings"
                  ></div>
                  <div className="p-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                      Real Estate
                    </h3>
                    <ul className="space-y-2 text-slate-700">
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Cash-flow properties</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Strategic locations</span>
                      </li>
                      <li className="flex items-center">
                        <GoldDot />
                        <span className="font-semibold">Long-term appreciation</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Desktop Overlay Layout */}
                <div className="hidden lg:block relative rounded-2xl shadow-2xl overflow-hidden group hover:shadow-3xl transition-all duration-500">
                  <div className="aspect-[4/3] relative">
                    {/* Background Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                      style={{
                        backgroundImage: `url('/images/investments/real-estate-bg.jpg')`
                      }}
                      role="img"
                      aria-label="Real estate background showing property development and buildings"
                    ></div>
                    
                    {/* Darker Gradient Overlay for Better Text Contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-slate-900/35 to-slate-900/10 md:from-black/70 md:via-slate-900/50 md:to-slate-900/20"></div>
                    
                    {/* Content - Clean, Professional */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8 z-10">
                      {/* Text Background Box for Maximum Readability */}
                      <div className="bg-white/90 text-ink-heading border border-slate-200 shadow-sm rounded-lg p-6 md:bg-black/35 md:text-white md:border-white/20">
                        <h3 className="text-2xl md:text-3xl font-bold text-ink-heading md:text-white drop-shadow-sm mb-4 group-hover:text-brand-gold transition-colors">
                          Real Estate
                        </h3>
                        
                        {/* Simple List with Better Contrast */}
                        <ul className="space-y-2 text-ink-body md:text-white/90">
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Cash-flow properties</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Strategic locations</span>
                          </li>
                          <li className="flex items-center">
                            <GoldDot />
                            <span className="font-semibold">Long-term appreciation</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* Investment Philosophy Section - TEXT LEFT + MEDIA RIGHT */}
      <section className="py-20 bg-surface-tint">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <ScrollReveal direction="right">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-ink-heading mb-4">Our Investment Philosophy</h2>
                  <p className="text-xl text-ink-body mb-6">
                    We believe in the power of patient capital, disciplined investing, and building businesses that create lasting value.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <ScrollReveal direction="right" delay={100}>
                    <div className="flex items-start">
                      <CheckBadge className="mt-1 mr-4" />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Long-term Value Creation</h3>
                        <p className="text-ink-body">We focus on investments that generate sustainable returns over multiple market cycles.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  
                  <ScrollReveal direction="right" delay={200}>
                    <div className="flex items-start">
                      <CheckBadge className="mt-1 mr-4" />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Risk Management</h3>
                        <p className="text-ink-body">Comprehensive due diligence and portfolio diversification protect investor capital.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  
                  <ScrollReveal direction="right" delay={300}>
                    <div className="flex items-start">
                      <CheckBadge className="mt-1 mr-4" />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Community Impact</h3>
                        <p className="text-ink-body">Our investments contribute positively to communities and stakeholders.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </ScrollReveal>
            
            {/* Media Content */}
            <ScrollReveal direction="left">
              <div className="relative">
              <div className="aspect-[4/3] bg-cover bg-center bg-no-repeat rounded-2xl shadow-2xl overflow-hidden relative">
                {/* Fallback Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url('/images/sections/investment-philosophy.jpg')`
                  }}
                  role="img"
                  aria-label="Investment philosophy illustration showing strategic planning and analysis"
                ></div>
                
                {/* Video Element - Unified Styling */}
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                  style={{ zIndex: 10 }}
                >
                  <source src="/videos/sections/company-overview.mp4" type="video/mp4" />
                </video>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Our Process Section - MEDIA LEFT + TEXT RIGHT */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Media Content */}
            <ScrollReveal direction="right" className="order-2 lg:order-1">
              <div className="relative">
              <div className="aspect-[4/3] bg-cover bg-center bg-no-repeat rounded-2xl shadow-2xl overflow-hidden relative">
                {/* Fallback Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url('/images/process/equity-analysis.jpg')`
                  }}
                  role="img"
                  aria-label="Equity analysis process showing research and data analysis"
                ></div>
                
                {/* Video Element - Unified Styling */}
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover rounded-2xl"
                  style={{ zIndex: 10 }}
                >
                  <source src="/videos/sections/investment-process.mp4" type="video/mp4" />
                </video>
              </div>
              </div>
            </ScrollReveal>
            
            {/* Text Content */}
            <ScrollReveal direction="left" className="order-1 lg:order-2">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-ink-heading mb-4">Our Investment Process</h2>
                  <p className="text-xl text-ink-body mb-6">
                    A systematic approach to identifying and executing high-potential investment opportunities.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <ScrollReveal direction="left" delay={100}>
                    <div className="flex items-start">
                      <NumberedBox number={1} />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Market Research & Analysis</h3>
                        <p className="text-ink-body">Comprehensive market analysis to identify trends, opportunities, and potential risks.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  
                  <ScrollReveal direction="left" delay={200}>
                    <div className="flex items-start">
                      <NumberedBox number={2} />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Due Diligence</h3>
                        <p className="text-ink-body">Thorough evaluation of financials, management, and business fundamentals.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                  
                  <ScrollReveal direction="left" delay={300}>
                    <div className="flex items-start">
                      <NumberedBox number={3} />
                      <div>
                        <h3 className="text-lg font-semibold text-ink-heading mb-2">Portfolio Integration</h3>
                        <p className="text-ink-body">Strategic integration into our diversified portfolio with ongoing monitoring.</p>
                      </div>
                    </div>
                  </ScrollReveal>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-ink-heading mb-4">
                Trusted by Partners
              </h2>
              <p className="text-xl text-ink-body max-w-3xl mx-auto">
                We&apos;re committed to building lasting relationships and delivering exceptional results.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal direction="up" delay={100}>
              <div className="bg-surface-base p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <LetterCircle letter="A" />
                  <div>
                    <div className="font-semibold text-ink-heading">Strategic Partner</div>
                    <div className="text-sm text-ink-body">Investment Firm</div>
                  </div>
                </div>
                <p className="text-ink-body italic">
                  &ldquo;Vinu Holdings brings exceptional strategic vision and operational excellence to every partnership.&rdquo;
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={200}>
              <div className="bg-surface-base p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <LetterCircle letter="B" />
                  <div>
                    <div className="font-semibold text-ink-heading">Real Estate Partner</div>
                    <div className="text-sm text-ink-body">Development Company</div>
                  </div>
                </div>
                <p className="text-ink-body italic">
                  &ldquo;Their approach to real estate investment combines market insight with long-term value creation.&rdquo;
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal direction="up" delay={300}>
              <div className="bg-surface-base p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <LetterCircle letter="C" />
                  <div>
                    <div className="font-semibold text-ink-heading">Venture Partner</div>
                    <div className="text-sm text-ink-body">Business Owner</div>
                  </div>
                </div>
              <p className="text-ink-body italic">
                &ldquo;Working with Vinu Holdings has been transformative for our business growth and expansion.&rdquo;
              </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Founder Notes Section - TEXT CENTER + MEDIA GRID */}
      <section className="py-20 bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-ink-heading mb-4">Founder Notes</h2>
              <p className="text-xl text-ink-body max-w-3xl mx-auto">
                The vision and mission that drives our commitment to creating lasting value.
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Founder Image */}
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="aspect-[3/4] bg-cover bg-center bg-no-repeat rounded-2xl shadow-2xl overflow-hidden">
                  <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url('/images/team/founder.jpg')`
                    }}
                    role="img"
                    aria-label="Vinu Holdings founder portrait"
                  ></div>
                  {/* Overlay removed for clean media display */}
                </div>
              </div>
            </ScrollReveal>
            
            {/* Founder Notes Content */}
            <ScrollReveal direction="left">
              <div className="space-y-6">
              <div className="bg-surface-base p-8 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <h3 className="text-2xl font-bold text-ink-heading mb-4 group-hover:text-brand-gold transition-colors">Our Founding Vision</h3>
                <p className="text-ink-body mb-4">
                  Vinu Holdings was founded with a clear vision: to honor legacy while creating sustainable growth for future generations. 
                  We believe in the power of patient capital, disciplined investing, and building businesses that matter.
                </p>
                <p className="text-ink-body">
                  Our approach combines traditional investment wisdom with modern market opportunities, focusing on companies and 
                  assets that generate real value for stakeholders and communities.
                </p>
              </div>
              
              <div className="bg-surface-base p-8 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 group">
                <h3 className="text-2xl font-bold text-ink-heading mb-4 group-hover:text-brand-gold transition-colors">Our Mission</h3>
                <p className="text-ink-body mb-4">
                  To build a diversified portfolio of high-quality investments that deliver consistent returns while contributing 
                  positively to the communities we serve.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <BlueDot />
                    <span className="text-ink-body">Long-term value creation</span>
                  </div>
                  <div className="flex items-center">
                    <BlueDot />
                    <span className="text-ink-body">Ethical business practices</span>
                  </div>
                  <div className="flex items-center">
                    <BlueDot />
                    <span className="text-ink-body">Sustainable growth focus</span>
                  </div>
                  <div className="flex items-center">
                    <BlueDot />
                    <span className="text-ink-body">Community impact</span>
                  </div>
                </div>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>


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
          <ScrollReveal direction="up">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get In Touch</h2>
              <p className="text-xl text-slate-200 max-w-3xl mx-auto">
                Interested in partnering with us or learning more about our investment opportunities?
              </p>
            </div>
          </ScrollReveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Information Panel - Better Contrast */}
            <ScrollReveal direction="right" delay={100}>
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
            </ScrollReveal>
            
            {/* Contact Form */}
            <ScrollReveal direction="left" delay={200}>
              <div className="bg-slate-900/40 backdrop-blur-md border border-white/20 p-8 rounded-xl shadow-xl">
                <ContactForm />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      </main>
      {/* Footer */}
      <Footer />
      </div>
    </>
  );
}
