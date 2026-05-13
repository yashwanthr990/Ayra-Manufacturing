export default function Process() {
  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section id="process" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 fade-up">
            <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">How We Work</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4">
              Streamlined Process
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative fade-up">
              <div className="process-line">
                <div className="w-16 h-16 bg-dark-900 border-2 border-brand-500 rounded-2xl flex items-center justify-center mb-6 relative z-10 mx-auto lg:mx-0">
                  <span className="text-brand-400 font-display font-bold text-xl">01</span>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold text-white mb-3">Quote & Review</h3>
                <p className="text-gray-400 text-sm">Submit your CAD files. We review manufacturability and provide a detailed quote within 24h.</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="process-line">
                <div className="w-16 h-16 bg-dark-900 border-2 border-brand-500 rounded-2xl flex items-center justify-center mb-6 relative z-10 mx-auto lg:mx-0">
                  <span className="text-brand-400 font-display font-bold text-xl">02</span>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold text-white mb-3">Engineering</h3>
                <p className="text-gray-400 text-sm">Our team optimizes toolpaths and programs the CNC machines for maximum efficiency.</p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="process-line">
                <div className="w-16 h-16 bg-dark-900 border-2 border-brand-500 rounded-2xl flex items-center justify-center mb-6 relative z-10 mx-auto lg:mx-0">
                  <span className="text-brand-400 font-display font-bold text-xl">03</span>
                </div>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold text-white mb-3">Manufacturing</h3>
                <p className="text-gray-400 text-sm">Production begins. Rigorous in-process quality checks ensure dimensional accuracy.</p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative fade-up" style={{ transitionDelay: '0.3s' }}>
              <div className="w-16 h-16 bg-brand-500 border-2 border-brand-500 rounded-2xl flex items-center justify-center mb-6 relative z-10 mx-auto lg:mx-0 shadow-lg shadow-brand-500/25">
                <span className="text-dark-950 font-display font-bold text-xl">04</span>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold text-white mb-3">Quality & Dispatch</h3>
                <p className="text-gray-400 text-sm">Final CMM inspection, secure packaging, and global dispatch with tracking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
