import { motion } from "framer-motion";
import { Check } from "lucide-react";

const packages = [
  {
    name: "Starter Package",
    subtitle: "Ideal for small businesses starting their online presence.",
    features: [
      "Single-page business website",
      "Mobile responsive design",
      "Contact form integration",
      "WhatsApp contact button",
      "Google Maps integration",
      "Basic business information sections",
      "Fast loading performance",
    ],
    cta: "Contact Us",
    featured: false,
  },
  {
    name: "Standard Package",
    subtitle: "Best for businesses wanting a more complete website.",
    features: [
      "Multi-page website (Home, Services, Contact, etc.)",
      "Modern UI/UX design",
      "Mobile responsive design",
      "Lead capture forms",
      "WhatsApp integration",
      "Image gallery or service sections",
      "Optimized website performance",
    ],
    cta: "Discuss Your Project",
    featured: true,
  },
];

const PackagesSection = () => {
  return (
    <section id="packages" className="section-padding">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Pricing</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">Our Packages</h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Pricing varies depending on client needs. Choose the package that fits your business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`relative p-8 rounded-2xl border shadow-card flex flex-col ${
                pkg.featured
                  ? "border-primary/40 bg-gradient-card shadow-glow"
                  : "border-border/50 bg-card"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3 left-8 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-primary text-primary-foreground">
                  Popular
                </span>
              )}
              <h3 className="font-display text-2xl font-bold">{pkg.name}</h3>
              <p className="text-muted-foreground text-sm mt-2 mb-6">{pkg.subtitle}</p>
              <ul className="space-y-3 flex-1 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  pkg.featured
                    ? "bg-gradient-primary text-primary-foreground hover:opacity-90"
                    : "border border-border hover:bg-secondary text-foreground"
                }`}
              >
                {pkg.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          Pricing varies based on project requirements. Contact us to get a custom quote tailored to your business needs.
        </motion.p>
      </div>
    </section>
  );
};

export default PackagesSection;
