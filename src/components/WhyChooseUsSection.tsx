import { motion } from "framer-motion";
import { Sparkles, Clock, Smartphone, Award, Gauge, Shield } from "lucide-react";

const points = [
  { icon: Sparkles, label: "Modern website design" },
  { icon: Clock, label: "Fast delivery process" },
  { icon: Smartphone, label: "Mobile-first approach" },
  { icon: Award, label: "Professional user experience" },
  { icon: Gauge, label: "Optimized for performance" },
  { icon: Shield, label: "Reliable technologies" },
];

const WhyChooseUsSection = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Us</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Why Businesses Choose SiteForge AI
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center gap-4 p-5 rounded-xl bg-card border border-border/50 shadow-card"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <p.icon size={20} className="text-primary" />
              </div>
              <span className="font-medium">{p.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
