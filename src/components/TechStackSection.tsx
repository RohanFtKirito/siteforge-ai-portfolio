import { motion } from "framer-motion";
import { Code2, Paintbrush, Cloud, Gauge } from "lucide-react";

const techs = [
  {
    icon: Code2,
    name: "React",
    desc: "Modern frontend library for building fast and dynamic user interfaces.",
  },
  {
    icon: Paintbrush,
    name: "TailwindCSS",
    desc: "Utility-first CSS framework for modern responsive design.",
  },
  {
    icon: Cloud,
    name: "Firebase Hosting",
    desc: "Reliable and fast cloud hosting for secure and scalable websites.",
  },
  {
    icon: Gauge,
    name: "Modern Web Optimization",
    desc: "Performance-focused development for fast loading and smooth experience.",
  },
];

const TechStackSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Stack</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Technology We Use</h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            We build with modern web technologies to ensure speed, reliability, and scalability.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {techs.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-card border border-border/50 shadow-card"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <t.icon size={26} className="text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{t.name}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
