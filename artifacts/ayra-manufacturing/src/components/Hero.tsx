import { useGetStats } from "@workspace/api-client-react";

export default function Hero() {
  const { data: stats } = useGetStats();

  return (
    <section className="hero-bg grid-pattern min-h-screen flex items-center relative pt-20">
      {/* Decorative Elements */}
      <div className="absolute top-40 right-10 w-72 h-72 bg-brand-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-brand-500/3 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="fade-up">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-brand-500/10 border border-brand-500/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
              <span className="text-brand-400 text-sm font-medium">Precision Manufacturing & Global Export</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Engineering
              <span className="text-glow bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent"> Precision</span>
              <br />Delivered
              <span className="text-glow bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent"> Globally</span>
            </h1>

            <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-lg">
              From concept to delivery — Ayra manufactures high-precision CNC machined, laser-cut, and 3D-printed components with tolerances up to <span className="text-brand-400 font-semibold">±0.01mm</span>. Trusted by clients across 25+ countries.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="btn-shine bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 px-8 py-4 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-brand-500/25 transition-all duration-300 transform hover:-translate-y-0.5">
                Request a Quote
              </a>
              <a href="#services" className="border border-gray-700 text-white px-8 py-4 rounded-xl font-semibold text-base hover:border-brand-500/50 hover:bg-brand-500/5 transition-all duration-300">
                Explore Services →
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-8 mt-12 pt-8 border-t border-gray-800/50">
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-white stat-number" data-target={stats?.countriesServed || 25}>0</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Countries Served</div>
              </div>
              <div className="w-px h-12 bg-gray-800"></div>
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-white stat-number" data-target={stats?.projectsDelivered || 500}>0</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Projects Delivered</div>
              </div>
              <div className="w-px h-12 bg-gray-800"></div>
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-white stat-number" data-target={stats?.qualityRate || 99}>0</div>
                <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">Quality Rate %</div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="hidden lg:block relative fade-up">
            <div className="relative">
              {/* Main Visual Card */}
              <div className="gradient-border rounded-2xl p-8 relative overflow-hidden">
                <div className="grid grid-cols-2 gap-4">
                  {/* CNC Visual */}
                  <div className="bg-dark-900/80 rounded-xl p-6 border border-gray-800/50 hover:border-brand-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">3-Axis CNC</h4>
                    <p className="text-gray-500 text-xs">±0.01mm tolerance</p>
                  </div>

                  {/* Laser Visual */}
                  <div className="bg-dark-900/80 rounded-xl p-6 border border-gray-800/50 hover:border-brand-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                      </svg>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">Laser Cutting</h4>
                    <p className="text-gray-500 text-xs">Fiber & CO₂ laser</p>
                  </div>

                  {/* 3D Print Visual */}
                  <div className="bg-dark-900/80 rounded-xl p-6 border border-gray-800/50 hover:border-brand-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                      </svg>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">3D Printing</h4>
                    <p className="text-gray-500 text-xs">SLA / SLS / FDM</p>
                  </div>

                  {/* Export Visual */}
                  <div className="bg-dark-900/80 rounded-xl p-6 border border-gray-800/50 hover:border-brand-500/30 transition-all duration-300">
                    <div className="w-12 h-12 bg-brand-500/10 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <h4 className="text-white font-semibold text-sm mb-1">Global Export</h4>
                    <p className="text-gray-500 text-xs">25+ countries</p>
                  </div>
                </div>

                {/* Floating Accuracy Badge */}
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-br from-brand-500 to-brand-600 rounded-xl p-4 shadow-2xl shadow-brand-500/20 float-anim">
                  <div className="text-dark-950 font-display font-bold text-2xl">99.7%</div>
                  <div className="text-dark-900 text-xs font-medium">Accuracy Rate</div>
                </div>
              </div>

              {/* Decorative Lines */}
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-brand-500/10 rounded-2xl transform rotate-12"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 border border-brand-500/10 rounded-xl transform -rotate-6"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-gray-500 text-xs uppercase tracking-widest mb-2">Scroll</span>
        <svg className="w-4 h-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
        </svg>
      </div>
    </section>
  );
}
