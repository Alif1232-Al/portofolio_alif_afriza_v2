"use client";

import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import GlassCard from "@/components/cards/GlassCard";

import {
  fadeInUp,
  staggerContainer,
} from "@/lib/motion";

const skills = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Flask",
  "Flutter",
];

const AboutPreview = () => {
  return (
    <section className="py-32">
      <Container>
        <SectionTitle
          title="About Me"
          subtitle="Passionate frontend developer focused on creating modern, interactive, and visually engaging web experiences."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-10"
        >
          <motion.div variants={fadeInUp}>
            <GlassCard className="h-full">
              <p className="text-zinc-300 leading-relaxed text-lg">
                I am a semester 6 Informatics Engineering student
                passionate about frontend development, modern UI/UX,
                and interactive web experiences.
              </p>

              <p className="text-zinc-400 leading-relaxed mt-6">
                I enjoy building premium websites using
                Next.js, TypeScript, Tailwind CSS,
                and modern animation libraries.
              </p>
            </GlassCard>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <GlassCard>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-violet-500 transition"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default AboutPreview;