"use client";

import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import GlassCard from "@/components/cards/GlassCard";

const services = [
  "Portfolio Website",
  "Landing Page",
  "Company Profile",
  "Dashboard Admin",
  "UI/UX Design",
  "Custom Next.js Website",
];

const ServicesPreview = () => {
  return (
    <section className="py-32">
      <Container>
        <SectionTitle
          title="Services"
          subtitle="Helping brands, startups, and businesses build modern digital experiences."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
            >
              <GlassCard className="hover:border-violet-500 transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-2xl font-semibold">
                  {service}
                </h3>

                <p className="text-zinc-400 mt-4">
                  Modern and responsive digital solution
                  crafted with premium UI/UX.
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesPreview;