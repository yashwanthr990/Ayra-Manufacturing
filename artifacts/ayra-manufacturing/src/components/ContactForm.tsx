import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmitQuote } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const quoteSchema = z.object({
  name: z.string().min(1, "Name is required"),
  company: z.string().optional(),
  email: z.string().email("Invalid email address"),
  country: z.string().optional(),
  service: z.string().min(1, "Service is required"),
  quantity: z.string().optional(),
  material: z.string().optional(),
  message: z.string().min(1, "Project details are required"),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export default function ContactForm() {
  const { toast } = useToast();
  const submitQuote = useSubmitQuote();
  const [success, setSuccess] = useState(false);

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      country: "",
      service: "",
      quantity: "",
      material: "",
      message: "",
    },
  });

  const onSubmit = (data: QuoteFormValues) => {
    submitQuote.mutate(
      { data },
      {
        onSuccess: () => {
          setSuccess(true);
          form.reset();
          setTimeout(() => setSuccess(false), 5000);
          toast({
            title: "Quote request submitted",
            description: "We'll get back to you within 24 hours.",
          });
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Submission failed",
            description: "There was an error submitting your request.",
          });
        },
      }
    );
  };

  return (
    <>
      <div className="section-divider max-w-7xl mx-auto"></div>

      <section id="contact" className="py-24 lg:py-32 relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500/5 rounded-full blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div className="fade-up">
              <span className="text-brand-500 text-sm font-semibold tracking-[0.3em] uppercase">Get In Touch</span>
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mt-4 mb-6">
                Let's Build<br />
                <span className="bg-gradient-to-r from-brand-400 to-brand-600 bg-clip-text text-transparent">Something Great</span>
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                Ready to bring your designs to life? Send us your specifications and we'll provide a detailed quote within 24 hours. No project is too small or too complex.
              </p>

              {/* Contact Info */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Email</div>
                    <div className="text-white font-medium">export@ayramanufacturing.com</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Phone</div>
                    <div className="text-white font-medium">+91 XXX XXX XXXX</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-brand-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Location</div>
                    <div className="text-white font-medium">India — Serving Worldwide</div>
                  </div>
                </div>
              </div>

              {/* Response Time Badge */}
              <div className="mt-10 bg-dark-900/60 border border-gray-800/50 rounded-xl p-4 inline-flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-300 text-sm">Average response time: <span className="text-brand-400 font-semibold">under 4 hours</span></span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="fade-up" style={{ transitionDelay: '0.1s' }}>
              <div className="bg-gradient-to-br from-dark-900 to-dark-950 border border-gray-800/50 rounded-2xl p-8">
                <form id="quoteForm" onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Full Name *</label>
                      <input 
                        {...form.register("name")}
                        type="text" 
                        placeholder="John Doe" 
                        className={`w-full bg-dark-950 border ${form.formState.errors.name ? 'border-red-500' : 'border-gray-800'} rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300`}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Company</label>
                      <input 
                        {...form.register("company")}
                        type="text" 
                        placeholder="Your Company" 
                        className="w-full bg-dark-950 border border-gray-800 rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Email *</label>
                      <input 
                        {...form.register("email")}
                        type="email" 
                        placeholder="john@company.com" 
                        className={`w-full bg-dark-950 border ${form.formState.errors.email ? 'border-red-500' : 'border-gray-800'} rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300`}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Country</label>
                      <select 
                        {...form.register("country")}
                        className="w-full bg-dark-950 border border-gray-800 rounded-xl px-4 py-3.5 text-white text-sm transition-all duration-300 appearance-none cursor-pointer"
                      >
                        <option value="">Select Country</option>
                        <option value="United States">United States</option>
                        <option value="Germany">Germany</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                        <option value="UAE">UAE</option>
                        <option value="Japan">Japan</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-400 text-sm font-medium mb-2">Service Required *</label>
                    <select 
                      {...form.register("service")}
                      className={`w-full bg-dark-950 border ${form.formState.errors.service ? 'border-red-500' : 'border-gray-800'} rounded-xl px-4 py-3.5 text-white text-sm transition-all duration-300 appearance-none cursor-pointer`}
                    >
                      <option value="">Select Service</option>
                      <option value="CNC 3-Axis Machining">CNC 3-Axis Machining</option>
                      <option value="Laser Cutting">Laser Cutting</option>
                      <option value="3D Printing">3D Printing (SLA/SLS/FDM)</option>
                      <option value="Surface Finishing">Surface Finishing</option>
                      <option value="Assembly">Assembly</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Material</label>
                      <input 
                        {...form.register("material")}
                        type="text" 
                        placeholder="e.g., Aluminum 6061" 
                        className="w-full bg-dark-950 border border-gray-800 rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 text-sm font-medium mb-2">Quantity</label>
                      <input 
                        {...form.register("quantity")}
                        type="text" 
                        placeholder="e.g., 100 pcs" 
                        className="w-full bg-dark-950 border border-gray-800 rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-400 text-sm font-medium mb-2">Project Details *</label>
                    <textarea 
                      {...form.register("message")}
                      rows={4} 
                      placeholder="Describe your project, tolerances required, surface finish, timeline..." 
                      className={`w-full bg-dark-950 border ${form.formState.errors.message ? 'border-red-500' : 'border-gray-800'} rounded-xl px-4 py-3.5 text-white text-sm placeholder-gray-600 transition-all duration-300 resize-none`}
                    ></textarea>
                  </div>

                  <div className="mb-8">
                    <label className="block text-gray-400 text-sm font-medium mb-2">Attach CAD Files</label>
                    <div className="border-2 border-dashed border-gray-800 rounded-xl p-6 text-center hover:border-brand-500/30 transition-colors duration-300 cursor-pointer">
                      <svg className="w-8 h-8 text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/>
                      </svg>
                      <p className="text-gray-500 text-sm">Drop files here or click to upload</p>
                      <p className="text-gray-600 text-xs mt-1">STEP, IGES, STL, DWG, PDF (Max 50MB)</p>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={submitQuote.isPending}
                    className="btn-shine w-full bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 py-4 rounded-xl font-bold text-base hover:shadow-xl hover:shadow-brand-500/25 transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitQuote.isPending ? "Submitting..." : "Submit Quote Request →"}
                  </button>
                </form>

                {/* Success Message */}
                {success && (
                  <div id="successMsg" className="mt-6 bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-center">
                    <div className="text-green-400 font-semibold mb-1">✓ Quote Request Submitted!</div>
                    <p className="text-green-400/70 text-sm">We'll get back to you within 24 hours with a detailed quote.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
