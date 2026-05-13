export default function Capabilities() {
  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section id="capabilities" className="py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-up">
              <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Technical Specs</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Uncompromising <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">Precision</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Our ISO-certified facility is equipped with advanced metrology equipment to verify that every dimension meets your exact specifications.
              </p>

              <div className="space-y-8">
                {/* Tolerance Bar 1 */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-medium">CNC Milling Tolerance</span>
                    <span className="text-brand-400 font-bold">±0.01 mm</span>
                  </div>
                  <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
                    <div className="tolerance-bar w-[95%]"></div>
                  </div>
                </div>

                {/* Tolerance Bar 2 */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-medium">CNC Turning Tolerance</span>
                    <span className="text-brand-400 font-bold">±0.005 mm</span>
                  </div>
                  <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
                    <div className="tolerance-bar w-[98%]"></div>
                  </div>
                </div>

                {/* Tolerance Bar 3 */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-white font-medium">Laser Cutting Tolerance</span>
                    <span className="text-brand-400 font-bold">±0.1 mm</span>
                  </div>
                  <div className="h-1.5 w-full bg-dark-900 rounded-full overflow-hidden">
                    <div className="tolerance-bar w-[85%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Stats grid */}
            <div className="grid grid-cols-2 gap-4 fade-up">
              <div className="bg-dark-900 border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-brand-500/30 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:bg-brand-500/10 transition-all"></div>
                <div className="relative z-10">
                  <svg className="w-8 h-8 text-brand-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                  </svg>
                  <div className="text-3xl font-display font-bold text-white mb-1">ISO 9001</div>
                  <div className="text-sm text-gray-500">Certified Facility</div>
                </div>
              </div>

              <div className="bg-dark-900 border border-gray-800 rounded-2xl p-8 relative overflow-hidden group hover:border-brand-500/30 transition-all mt-8">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-bl-full transform translate-x-12 -translate-y-12 group-hover:bg-brand-500/10 transition-all"></div>
                <div className="relative z-10">
                  <svg className="w-8 h-8 text-brand-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/>
                  </svg>
                  <div className="text-3xl font-display font-bold text-white mb-1">100%</div>
                  <div className="text-sm text-gray-500">CMM Inspection</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
