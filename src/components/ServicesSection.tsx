import { motion } from "framer-motion";
import { Layout, Globe, Smartphone, MessageSquare, Zap, MapPin } from "lucide-react";

const services = [
  {
    icon: Layout,
    title: "Business Landing Pages",
    desc: "Custom landing pages designed to showcase services, attract leads, and build credibility.",
  },
  {
    icon: Globe,
    title: "Professional Business Websites",
    desc: "Multi-page websites that present your business professionally with services, galleries, and contact options.",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive Design",
    desc: "All websites are fully optimized for mobile, tablet, and desktop devices.",
  },
  {
    icon: MessageSquare,
    title: "Contact & Lead Capture",
    desc: "Integrated contact forms, WhatsApp buttons, and call-to-action features to help businesses capture leads.",
  },
  {
    icon: Zap,
    title: "Performance Optimized Websites",
    desc: "Fast-loading, lightweight websites designed for smooth user experience.",
  },
  {
    icon: MapPin,
    title: "Google Presence Support",
    desc: "Websites designed to complement Google Business profiles and improve digital presence.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">What We Provide</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Our Services</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <s.icon size={22} className="text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
