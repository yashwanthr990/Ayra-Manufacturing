import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Marquee from "../components/Marquee";
import Services from "../components/Services";
import Capabilities from "../components/Capabilities";
import Process from "../components/Process";
import Industries from "../components/Industries";
import GlobalExport from "../components/GlobalExport";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Trigger counter animation if it's a stat number
          if (entry.target.classList.contains('stat-number') && !entry.target.hasAttribute('data-animated')) {
            entry.target.setAttribute('data-animated', 'true');
            const target = parseInt(entry.target.getAttribute('data-target') || '0');
            animateValue(entry.target, 0, target, 2000);
          }
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up, .stat-number').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const animateValue = (obj: Element, start: number, end: number, duration: number) => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // Easing function
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      obj.innerHTML = Math.floor(easeOutQuart * (end - start) + start).toString();
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        obj.innerHTML = end.toString();
      }
    };
    window.requestAnimationFrame(step);
  };

  return (
    <div className="bg-dark-950 min-h-screen text-white font-sans selection:bg-brand-500 selection:text-dark-950">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Capabilities />
      <Process />
      <Industries />
      <GlobalExport />
      <Testimonials />
      <ContactForm />
      <Footer />
    </div>
  );
}
