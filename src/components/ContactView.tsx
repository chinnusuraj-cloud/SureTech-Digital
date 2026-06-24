import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Facebook, Twitter, Linkedin, Instagram, Sparkles } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please complete the required fields.");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API pipeline
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <div className="bg-white text-slate-700 font-sans pt-24 pb-20 overflow-x-hidden">
      
      {/* Page Header */}
      <section className="bg-slate-50 py-16 border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-block bg-blue-50 text-blue-600 text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-md">
            Contact Us
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-slate-900 tracking-tight">
            Let’s Build Something Amazing
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Have questions about SEO optimization, website builds, or custom campaign structures? Contact our Visakhapatnam headquarters.
          </p>
        </div>
      </section>

      {/* Contact Grid Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left side: Form Panel (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10" />
              
              <div className="text-left space-y-3 mb-8">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                  Send Us a Message
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  We typically reply with a full custom report and audit guidelines within 24 business hours.
                </p>
              </div>

              {isSubmitted ? (
                /* Success Screen state */
                <div className="py-12 px-4 text-center space-y-5 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle className="w-9 h-9" />
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-slate-900 text-lg sm:text-xl">Inquiry Received Successfully!</h4>
                    <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
                      Thank you for contacting SureTech Digital. Siddharth Varma or one of our performance coordinators will review your site credentials and reach out shortly.
                    </p>
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                /* Interactive Form block */
                <form onSubmit={handleFormSubmit} className="space-y-5 text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Anand Kumar"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. anand@company.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      placeholder="e.g. SEO Campaign & Lead Generation Growth"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-600 uppercase">
                      Detailed Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell us about your brand goals, current roadblocks, and expected timeframe..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? 'Submitting Form...' : 'Send Message Now'}
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right side: Contact Coordinates (5 cols) */}
            <div className="lg:col-span-5 space-y-8 text-left">
              
              {/* Box info */}
              <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-6">
                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 border-l-4 border-blue-600 pl-3">
                  SureTech Office Details
                </h3>

                <div className="space-y-5">
                  <div className="flex gap-3.5 items-start">
                    <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase">Business Address</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        Seethammadhara, Visakhapatnam, <br />
                        Andhra Pradesh, India
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase">Phone Number</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        <a href="tel:8019050220" className="hover:text-blue-600 transition-colors font-semibold">8019050220</a>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Support hours: 9:30 AM - 6:30 PM (IST)</p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase">Email Inbox</h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        <a href="mailto:contact@suretechdigital.com" className="hover:text-blue-600 transition-colors font-semibold">contact@suretechdigital.com</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h4 className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-3">Follow our insights</h4>
                  <div className="flex gap-3">
                    <a href="#" className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all">
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:bg-blue-400 hover:text-white hover:border-blue-400 transition-all">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:bg-blue-700 hover:text-white hover:border-blue-700 transition-all">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-slate-500 hover:bg-pink-600 hover:text-white hover:border-pink-600 transition-all">
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* FAQ Promo box */}
              <div className="p-5 bg-blue-50 border border-blue-100 rounded-2xl flex gap-3">
                <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Looking for custom branding?</h4>
                  <p className="text-[11px] text-slate-500">We draft complete visual guidelines including typography spacing and corporate asset kits.</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* GOOGLE MAP INTEGRATION */}
      <section className="py-6 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 text-center mb-8">
            <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900">Our Visakhapatnam Office Location</h3>
            <p className="text-slate-500 text-xs sm:text-sm">Visit our physical workspace in Andhra Pradesh for in-person consultations.</p>
          </div>
          
          <div className="w-full h-80 sm:h-96 rounded-2xl border border-slate-200 overflow-hidden shadow-inner bg-slate-100">
            {/* Real embedded Google Maps matching Seethammadhara Visakhapatnam */}
            <iframe 
              title="SureTech Digital Office Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15201.218330752763!2d83.30397577551067!3d17.730303866160105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39434863ab54a1%3A0xe67bc58276f0927!2sSeethammadhara%2C%20Visakhapatnam%2C%20Andhra%20Pradesh%20530013!5e0!3m2!1sen!2sin!4v1719213101235!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
