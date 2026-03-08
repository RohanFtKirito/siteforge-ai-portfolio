import { motion } from "framer-motion";
import { Palette, Zap, Smartphone, Target, Shield } from "lucide-react";

const values = [
  { icon: Palette, label: "Modern design" },
  { icon: Zap, label: "Fast performance" },
  { icon: Smartphone, label: "Mobile-first experience" },
  { icon: Target, label: "Conversion-focused layouts" },
  { icon: Shield, label: "Reliable technology" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Who We Are</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">About SiteForge AI</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-5 text-muted-foreground text-base md:text-lg leading-relaxed mb-14 text-center max-w-3xl mx-auto"
        >
          <p>
            SiteForge AI is a digital web development studio focused on helping businesses
            establish a strong online presence.
          </p>
          <p>
            Many local businesses rely only on Google listings or social media, but without a
            professional website they miss valuable opportunities to attract new customers.
          </p>
          <p>
            Our mission is to provide clean, fast, and professional websites that help businesses
            stand out, build credibility, and convert visitors into customers.
          </p>
          <p>
            We focus on simplicity, performance, and modern design to create websites that truly
            represent the brand and drive results.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {values.map((v, i) => (
            <motion.div
              key={v.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center gap-3 p-5 rounded-xl bg-card border border-border/50 shadow-card"
            >
              <v.icon size={24} className="text-primary" />
              <span className="text-sm font-medium text-center">{v.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
