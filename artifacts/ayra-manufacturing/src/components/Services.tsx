export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 fade-up">
          <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Core Capabilities</span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
            Precision Manufacturing Services
          </h2>
          <p className="text-gray-400 text-lg">
            State-of-the-art machinery operated by expert engineers to deliver complex components with uncompromised quality.
          </p>
        </div>

        {/* Main 3 Services */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* CNC Card */}
          <div className="service-card rounded-2xl p-8 group fade-up">
            <div className="w-14 h-14 bg-dark-900 border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-brand-500/50 transition-colors">
              <svg className="w-7 h-7 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">CNC Machining</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              3-axis, 4-axis, and 5-axis milling and turning for complex geometries in aluminum, steel, titanium, and engineered plastics.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Tolerances to ±0.01mm
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Prototype to production
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Complex surface milling
              </li>
            </ul>
          </div>

          {/* Laser Card */}
          <div className="service-card rounded-2xl p-8 group fade-up" style={{ transitionDelay: '0.1s' }}>
            <div className="w-14 h-14 bg-dark-900 border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-brand-500/50 transition-colors">
              <svg className="w-7 h-7 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">Laser Cutting</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              High-power fiber and CO₂ laser cutting for precise, clean edges on sheet metals, acrylics, and specialized materials.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Up to 25mm thickness
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                High-speed processing
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Minimal heat affected zone
              </li>
            </ul>
          </div>

          {/* 3D Print Card */}
          <div className="service-card rounded-2xl p-8 group fade-up" style={{ transitionDelay: '0.2s' }}>
            <div className="w-14 h-14 bg-dark-900 border border-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:border-brand-500/50 transition-colors">
              <svg className="w-7 h-7 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-400 transition-colors">3D Printing</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Industrial-grade additive manufacturing using SLA, SLS, and FDM technologies for rapid prototyping and end-use parts.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Wide material selection
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Complex internal structures
              </li>
              <li className="flex items-center text-sm text-gray-300">
                <svg className="w-4 h-4 text-brand-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"/></svg>
                Fast turnaround times
              </li>
            </ul>
          </div>
        </div>

        {/* 4 Secondary Services */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-dark-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-brand-500/30 transition-colors fade-up group">
            <svg className="w-6 h-6 text-gray-500 group-hover:text-brand-400 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/>
            </svg>
            <h4 className="text-white text-sm font-semibold">Surface Finishing</h4>
          </div>
          <div className="bg-dark-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-brand-500/30 transition-colors fade-up group" style={{ transitionDelay: '0.1s' }}>
            <svg className="w-6 h-6 text-gray-500 group-hover:text-brand-400 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
            </svg>
            <h4 className="text-white text-sm font-semibold">Assembly</h4>
          </div>
          <div className="bg-dark-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-brand-500/30 transition-colors fade-up group" style={{ transitionDelay: '0.2s' }}>
            <svg className="w-6 h-6 text-gray-500 group-hover:text-brand-400 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
            <h4 className="text-white text-sm font-semibold">Design Support</h4>
          </div>
          <div className="bg-dark-900/50 border border-gray-800 rounded-xl p-6 text-center hover:border-brand-500/30 transition-colors fade-up group" style={{ transitionDelay: '0.3s' }}>
            <svg className="w-6 h-6 text-gray-500 group-hover:text-brand-400 mx-auto mb-3 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <h4 className="text-white text-sm font-semibold">Quality Control</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
