import { motion } from "framer-motion";

import googleVertexPromptDesignImg from "@/assets/certificates/google-vertex-prompt-design.png";
import awsTechnicalEssentialsImg from "@/assets/certificates/aws-technical-essentials.png";
import awsCloudPractitionerEssentialsImg from "@/assets/certificates/aws-cloud-practitioner-essentials.png";
import geminiCertifiedStudentImg from "@/assets/certificates/gemini-certified-student.png";
import ibmBuildAnAiAgentImg from "@/assets/certificates/ibm-build-an-ai-agent.png";

const certificates = [
  {
    title: "Prompt Design in Vertex AI",
    provider: "Google Cloud",
    type: "Skill Badge",
    image: googleVertexPromptDesignImg,
  },
  {
    title: "AWS Technical Essentials",
    provider: "AWS Training & Certification",
    type: "Completion Certificate",
    image: awsTechnicalEssentialsImg,
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    provider: "AWS Training & Certification",
    type: "Completion Certificate",
    image: awsCloudPractitionerEssentialsImg,
  },
  {
    title: "Gemini Certified Student",
    provider: "Google for Education",
    type: "University Certificate",
    image: geminiCertifiedStudentImg,
  },
  {
    title: "Build an AI Agent",
    provider: "IBM SkillsBuild",
    type: "Course Badge",
    image: ibmBuildAnAiAgentImg,
    fit: "contain",
  },
];

const Certificates = () => {
  return (
    <section id="certificates" className="relative py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Professional <span className="text-primary">Certificates</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl mx-auto">
            Credentials and badges earned across cloud, AI, and agentic systems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {certificates.map((certificate, index) => (
            <motion.article
              key={certificate.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.45 }}
              className="glass-card overflow-hidden border-white/10 bg-card/80"
            >
              <div className="aspect-[4/3] overflow-hidden bg-muted/40">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className={`w-full h-full ${certificate.fit === "contain" ? "object-contain p-3" : "object-cover"}`}
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-bold tracking-widest uppercase text-primary mb-2">
                  {certificate.type}
                </p>
                <h3 className="font-display text-xl font-semibold text-foreground leading-tight">
                  {certificate.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  {certificate.provider}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
