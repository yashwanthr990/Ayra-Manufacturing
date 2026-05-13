export default function Industries() {
  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section id="industries" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-up">
            <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Industries We Serve</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4">
              Cross-Industry Expertise
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer">
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Automotive</span>
            </div>

            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.05s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Medical</span>
            </div>

            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.1s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Electronics</span>
            </div>

            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.15s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Aerospace</span>
            </div>

            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.2s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Industrial</span>
            </div>

            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.25s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Robotics</span>
            </div>
            
            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.3s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Defense</span>
            </div>
            
            <div className="bg-dark-900/40 border border-gray-800/30 rounded-xl p-6 text-center hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 fade-up group cursor-pointer" style={{ transitionDelay: '0.35s' }}>
              <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-500/20 transition-colors">
                <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <span className="text-white text-sm font-semibold">Energy</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
