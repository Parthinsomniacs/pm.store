import { Heart, Award, Globe, Zap, Target, Eye } from "lucide-react";

const team = [
  { name: "Parth Makwana", role: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" },
  { name: "John Smith", role: "CTO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80" },
  { name: "Sarah Johnson", role: "Head of Design", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
  { name: "Mike Wilson", role: "Head of Marketing", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80" },
];

const values = [
  { icon: Heart, title: "Customer First", desc: "Every decision starts with our customers in mind." },
  { icon: Award, title: "Quality Guaranteed", desc: "Only genuine, premium products in our store." },
  { icon: Globe, title: "Global Reach", desc: "Delivering excellence to 30+ countries." },
  { icon: Zap, title: "Innovation", desc: "Always ahead with the latest technology." },
];

const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24" style={{ background: "var(--bg-primary)" }}>
      {/* Hero */}
      <section className="py-20 text-center">
        <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Our Story</span>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-[#1a1a2e] mt-3 mb-6">About PM Store</h1>
        <p className="text-lg text-[#4a4a6a] max-w-2xl mx-auto leading-relaxed px-4">We're on a mission to make premium technology accessible to everyone. Founded in 2020, we've grown to serve 50,000+ customers globally.</p>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 bg-white rounded-3xl border border-gray-100 hover-lift">
              <div className="w-12 h-12 bg-[#FFE8DD] rounded-xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6 text-[#FF6B35]" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#1a1a2e] mb-3">Our Mission</h3>
              <p className="text-[#4a4a6a] leading-relaxed">To democratize access to premium technology by offering authentic products at competitive prices, backed by world-class customer service.</p>
            </div>
            <div className="p-10 bg-white rounded-3xl border border-gray-100 hover-lift">
              <div className="w-12 h-12 bg-[#EDE9FE] rounded-xl flex items-center justify-center mb-5">
                <Eye className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#1a1a2e] mb-3">Our Vision</h3>
              <p className="text-[#4a4a6a] leading-relaxed">To become the world's most trusted technology retailer, known for quality, innovation, and an exceptional shopping experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "50K+", label: "Customers" },
              { value: "500+", label: "Products" },
              { value: "99%", label: "Satisfaction" },
              { value: "4.9", label: "Avg Rating" },
            ].map((s, i) => (
              <div key={i} className="text-center p-8 bg-white rounded-2xl border border-gray-100">
                <p className="font-heading text-3xl font-bold text-[#FF6B35]">{s.value}</p>
                <p className="text-sm text-[#4a4a6a] mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl overflow-hidden h-[400px]">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80" alt="Office" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#FFF5EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">Principles</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1a1a2e] mt-2">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100 text-center hover-lift">
                  <div className="w-12 h-12 mx-auto bg-[#FFE8DD] rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#FF6B35]" />
                  </div>
                  <h4 className="font-semibold text-[#1a1a2e] mb-2">{v.title}</h4>
                  <p className="text-sm text-[#4a4a6a]">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-[#FF6B35] uppercase tracking-widest">People</span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1a1a2e] mt-2">Our Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 text-center hover-lift">
                <img src={member.image} alt={member.name} className="w-20 h-20 mx-auto rounded-full object-cover mb-4" />
                <h4 className="font-semibold text-[#1a1a2e]">{member.name}</h4>
                <p className="text-sm text-[#4a4a6a] mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
