import logoPath from "@assets/image_1778689544175.png";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-gray-800/30 bg-dark-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <img src={logoPath} alt="Ayra logo" className="w-10 h-10 object-contain" />
                <div>
                  <span className="font-display font-bold text-xl text-white tracking-wide">AYRA</span>
                  <span className="block text-[10px] text-brand-500 tracking-[0.3em] uppercase -mt-1">Manufacturing</span>
                </div>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Precision manufacturing partner delivering high-quality CNC, laser-cut, and 3D-printed components to clients worldwide.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-dark-900 border border-gray-800 rounded-lg flex items-center justify-center hover:border-brand-500/50 hover:bg-brand-500/10 transition-all duration-300">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-dark-900 border border-gray-800 rounded-lg flex items-center justify-center hover:border-brand-500/50 hover:bg-brand-500/10 transition-all duration-300">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-dark-900 border border-gray-800 rounded-lg flex items-center justify-center hover:border-brand-500/50 hover:bg-brand-500/10 transition-all duration-300">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-semibold mb-6">Services</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">CNC 3-Axis Machining</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Laser Cutting</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">3D Printing</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Surface Finishing</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Assembly Services</a></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="text-white font-semibold mb-6">Resources</h4>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Design Guidelines</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Material Database</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Tolerance Standards</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">Export Guide</a></li>
                <li><a href="#" className="text-gray-500 text-sm hover:text-brand-400 transition-colors">FAQ</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-white font-semibold mb-6">Stay Updated</h4>
              <p className="text-gray-500 text-sm mb-4">Subscribe for manufacturing insights and updates.</p>
              <form className="flex space-x-2" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email" className="flex-1 bg-dark-900 border border-gray-800 rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 transition-all duration-300" />
                <button type="submit" className="bg-brand-500 text-dark-950 px-4 py-3 rounded-lg font-semibold text-sm hover:bg-brand-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </button>
              </form>
            </div>
          </div>

          <div className="section-divider mt-12 mb-8"></div>

          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-gray-600 text-sm">© 2024 Ayra Manufacturing. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-600 text-sm hover:text-gray-400 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 text-sm hover:text-gray-400 transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-600 text-sm hover:text-gray-400 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <button 
        onClick={scrollToTop} 
        className="fixed bottom-8 right-8 w-12 h-12 bg-brand-500 text-dark-950 rounded-xl shadow-lg shadow-brand-500/25 flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300 hover:bg-brand-400 z-40 [&.visible]:opacity-100 [&.visible]:pointer-events-auto"
        id="backToTop"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
      </button>

      {/* Add logic to show backToTop button on scroll */}
      <script dangerouslySetInnerHTML={{__html: `
        window.addEventListener('scroll', () => {
          const btn = document.getElementById('backToTop');
          if (btn) {
            if (window.pageYOffset > 500) {
              btn.classList.add('visible');
            } else {
              btn.classList.remove('visible');
            }
          }
        });
      `}} />
    </>
  );
}
