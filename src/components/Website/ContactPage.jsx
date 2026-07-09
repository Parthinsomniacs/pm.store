import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from "lucide-react";

const contactInfo = [
  { icon: Mail, title: "Email Us", value: "support@pmstore.com", desc: "We reply within 24 hours", color: "text-[#FF6B35]", bg: "bg-[#FFE8DD]" },
  { icon: Phone, title: "Call Us", value: "+91 98765 43210", desc: "Mon - Sat, 9AM - 7PM", color: "text-[#7C3AED]", bg: "bg-[#EDE9FE]" },
  { icon: MapPin, title: "Visit Us", value: "Gujarat, India", desc: "Our headquarters", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: Clock, title: "Business Hours", value: "9:00 AM - 7:00 PM", desc: "Monday to Saturday", color: "text-amber-600", bg: "bg-amber-50" },
];

const faqs = [
  { q: "What payment methods do you accept?", a: "We accept all major credit cards, PayPal, UPI, and bank transfers." },
  { q: "How long does shipping take?", a: "Standard shipping takes 3-5 days. Express shipping is available for same-day or next-day delivery." },
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy on all products in original condition." },
  { q: "Are products genuine with warranty?", a: "Yes, all products are 100% genuine with official manufacturer warranty." },
];

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
      {/* Hero */}
      <section className="py-16 text-center">
        <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Reach Out</span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1a1a2e] mt-3 mb-4">Get in Touch</h1>
        <p className="text-[#4a4a6a] max-w-md mx-auto px-4">Have a question or feedback? We'd love to hear from you. Our team is always ready to help.</p>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 hover-lift cursor-default">
                  <div className={`w-11 h-11 ${info.bg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className={`w-5 h-5 ${info.color}`} />
                  </div>
                  <h4 className="text-sm font-heading font-semibold text-[#1a1a2e] mb-1">{info.title}</h4>
                  <p className="text-sm text-[#1a1a2e] font-medium">{info.value}</p>
                  <p className="text-xs text-[#4a4a6a] mt-1">{info.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Form */}
            <div className="lg:col-span-3 bg-white p-8 sm:p-10 rounded-3xl border border-gray-100">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-10 h-10 bg-[#FFE8DD] rounded-xl flex items-center justify-center">
                  <Send className="w-5 h-5 text-[#FF6B35]" />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#1a1a2e]">Send a Message</h3>
                  <p className="text-sm text-[#4a4a6a]">We'll get back to you within 24 hours</p>
                </div>
              </div>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm text-emerald-700 font-medium">✓ Message sent successfully! We'll respond soon.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Full Name</label>
                    <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Email</label>
                    <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Subject</label>
                  <input type="text" required value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#4a4a6a] block mb-2">Message</label>
                  <textarea rows="5" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 bg-[#FAFAFA] border border-gray-100 rounded-xl text-sm text-[#1a1a2e] placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors resize-none" />
                </div>
                <button type="submit" className="cursor-pointer inline-flex items-center px-7 py-3.5 bg-[#1a1a2e] text-white rounded-full font-medium hover:bg-[#FF6B35] transition-colors duration-300">
                  <Send className="w-4 h-4 mr-2" /> Send Message
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Map */}
              <div className="h-56 bg-white rounded-2xl border border-gray-100 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=80" alt="Map" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center bg-white/30">
                  <div className="bg-white p-3 rounded-xl shadow-lg text-center">
                    <MapPin className="w-5 h-5 text-[#FF6B35] mx-auto mb-1" />
                    <p className="text-xs font-medium text-[#1a1a2e]">Gujarat, India</p>
                  </div>
                </div>
              </div>

              {/* Live Chat */}
              <div className="p-6 bg-[#FFF5EE] rounded-2xl border border-[#FFE8DD]">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-heading font-semibold text-[#1a1a2e]">Live Chat</h4>
                    <p className="text-xs text-[#4a4a6a]">Avg response: 2 min</p>
                  </div>
                </div>
                <button className="cursor-pointer w-full py-3 mt-2 bg-[#FF6B35] text-white text-sm font-medium rounded-xl hover:bg-[#1a1a2e] transition-colors duration-300">
                  Start Chat
                </button>
              </div>

              {/* Social */}
              <div className="p-6 bg-white rounded-2xl border border-gray-100">
                <h4 className="text-sm font-heading font-semibold text-[#1a1a2e] mb-4">Follow Us</h4>
                <div className="flex space-x-3">
                  {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((s, i) => (
                    <button key={i} className="cursor-pointer flex-1 py-2.5 bg-[#FAFAFA] border border-gray-100 rounded-xl text-xs font-medium text-[#4a4a6a] hover:bg-[#FFE8DD] hover:text-[#FF6B35] hover:border-[#FFE8DD] transition-all duration-300">
                      {s.slice(0, 2)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">FAQ</span>
            <h2 className="font-heading text-3xl font-bold text-[#1a1a2e] mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:border-[#FFE8DD] transition-colors">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="cursor-pointer w-full text-left p-5 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#1a1a2e] pr-4">{faq.q}</span>
                  <span className={`text-[#FF6B35] text-xl font-light transition-transform duration-300 ${openFaq === i ? "rotate-45" : ""}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-sm text-[#4a4a6a] leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
