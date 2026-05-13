export default function Testimonials() {
  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-up">
            <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Client Feedback</span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="testimonial-card rounded-2xl p-8 fade-up">
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                "Ayra's precision on our CNC machined aluminum housings was exceptional. Tolerances were spot-on, and the surface finish exceeded our expectations. Their export process was seamless."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-500/20 rounded-full flex items-center justify-center">
                  <span className="text-brand-400 font-bold text-sm">MK</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Michael König</div>
                  <div className="text-gray-500 text-xs">Engineering Lead — Germany</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card rounded-2xl p-8 fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                "We needed rapid prototyping for our medical device components. Ayra delivered 3D printed parts in 48 hours with incredible detail quality. Now they're our go-to manufacturing partner."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-500/20 rounded-full flex items-center justify-center">
                  <span className="text-brand-400 font-bold text-sm">ST</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Sarah Thompson</div>
                  <div className="text-gray-500 text-xs">Product Manager — USA</div>
                </div>
              </div>
            </div>

            <div className="testimonial-card rounded-2xl p-8 fade-up" style={{ transitionDelay: '0.2s' }}>
              <div className="flex items-center space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                "The laser-cut stainless steel brackets Ayra produced for our automotive project were flawless. Great communication throughout, and delivery to the UAE was faster than expected."
              </p>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-500/20 rounded-full flex items-center justify-center">
                  <span className="text-brand-400 font-bold text-sm">AH</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">Ahmed Hassan</div>
                  <div className="text-gray-500 text-xs">Procurement Head — UAE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
