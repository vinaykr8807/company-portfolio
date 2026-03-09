import { motion } from "framer-motion";

const companyOverview =
  "The SmartBridge is a comprehensive platform focused on skill and knowledge development for young graduates transitioning into professional careers. It provides practical, industry-aligned learning solutions that bridge the gap between academic outcomes and workplace expectations. With a core objective of reducing this academia-industry disconnect, SmartBridge delivers structured skill deployment and pre-onboarding training that prepares early talent for real-world roles. Its programs are designed around current industry standards to ensure learners build relevant capabilities and enter their first job with confidence.";

const AboutCompany = () => {
  return (
    <section id="company" className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-4xl mx-auto text-center glass-card p-8 md:p-12"
        >
          <p className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-3">
            About Company
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">SmartBridge</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-left">
            {companyOverview}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutCompany;
