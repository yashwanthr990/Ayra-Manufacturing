export default function GlobalExport() {
  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section id="global" className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Globe Visual */}
            <div className="relative fade-up order-2 lg:order-1">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Globe Background */}
                <div className="absolute inset-8 rounded-full border border-brand-500/20 rotate-slow"></div>
                <div className="absolute inset-16 rounded-full border border-brand-500/10 rotate-slow" style={{ animationDirection: 'reverse' }}></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full bg-gradient-to-br from-brand-500/10 to-transparent flex items-center justify-center">
                    <div className="w-48 h-48 rounded-full bg-gradient-to-br from-brand-500/15 to-transparent flex items-center justify-center">
                      <div className="text-center">
                        <svg className="w-16 h-16 text-brand-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <div className="font-display text-4xl font-bold text-white">25+</div>
                        <div className="text-brand-400 text-sm">Countries</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Location Dots */}
                <div className="absolute top-[25%] left-[30%] w-3 h-3 bg-brand-500 rounded-full pulse-ring" title="Europe"></div>
                <div className="absolute top-[35%] right-[25%] w-3 h-3 bg-brand-500 rounded-full pulse-ring" style={{ animationDelay: '0.5s' }} title="Asia"></div>
                <div className="absolute bottom-[30%] left-[20%] w-3 h-3 bg-brand-500 rounded-full pulse-ring" style={{ animationDelay: '1s' }} title="Americas"></div>
                <div className="absolute bottom-[25%] right-[35%] w-3 h-3 bg-brand-500 rounded-full pulse-ring" style={{ animationDelay: '1.5s' }} title="Africa"></div>
              </div>
            </div>

            {/* Content */}
            <div className="fade-up order-1 lg:order-2">
              <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Global Reach</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Exporting Precision<br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">Worldwide</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Ayra Manufacturing exports precision-engineered components to clients across North America, Europe, Asia, and the Middle East. We handle all logistics, customs documentation, and international shipping.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Export Documentation</h4>
                    <p className="text-gray-500 text-sm">Complete customs paperwork, certificates of origin, and commercial invoices</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">International Shipping</h4>
                    <p className="text-gray-500 text-sm">Air freight, sea freight, and express courier options with full tracking</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Multi-Currency Payments</h4>
                    <p className="text-gray-500 text-sm">Accept payments in USD, EUR, GBP, and other major currencies</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Secure Packaging</h4>
                    <p className="text-gray-500 text-sm">Industrial-grade packaging to ensure parts arrive in perfect condition</p>
                  </div>
                </div>
              </div>

              {/* Region Tags */}
              <div className="flex flex-wrap gap-3">
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇺🇸 USA</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇩🇪 Germany</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇬🇧 UK</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇦🇪 UAE</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇯🇵 Japan</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇦🇺 Australia</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">🇨🇦 Canada</span>
                <span className="bg-dark-900 border border-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">+18 more</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
