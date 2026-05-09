"use client";

import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SocialLinks from "@/components/common/SocialLinks";

import {
  fadeInUp,
  staggerContainer,
} from "@/lib/motion";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        relative
        overflow-hidden
        pt-32
      "
    >
      <Container>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="
            grid
            lg:grid-cols-2
            gap-20
            items-center
          "
        >
          {/* LEFT CONTENT */}

          <motion.div
            variants={fadeInUp}
            className="max-w-3xl"
          >
            {/* SUBTITLE */}

            <p
              className="
                text-violet-400
                mb-5
                font-medium
                text-sm
                md:text-base
              "
            >
              Semester 6 Informatics Engineering Student
            </p>

            {/* TITLE */}

            <h1
              className="
                text-5xl
                md:text-7xl
                font-bold
                leading-tight
              "
            >
              Building

              <span className="gradient-text">
                {" "}
                premium{" "}
              </span>

              web experiences with modern UI.
            </h1>

            {/* DESCRIPTION */}

            <p
              className="
                mt-8
                text-zinc-400
                text-lg
                leading-relaxed
                max-w-2xl
              "
            >
              Passionate frontend developer focused on
              Next.js, modern animations, interactive
              interfaces, and clean user experience.
            </p>

            {/* CTA BUTTONS */}

            <div
              className="
                flex
                flex-wrap
                gap-4
                mt-10
              "
            >
              {/* VIEW PROJECTS */}

              <a
                href="#projects"
                className="
                  px-8
                  py-4
                  rounded-full
                  bg-violet-600
                  text-white
                  font-semibold
                  hover:scale-105
                  active:scale-95
                  transition-all
                  duration-300
                  shadow-lg
                  shadow-violet-500/30
                "
              >
                View Projects
              </a>

              {/* HIRE ME */}

              <a
                href="#services"
                className="
                  px-8
                  py-4
                  rounded-full
                  border
                  border-white/10
                  hover:bg-white/5
                  transition-all
                  duration-300
                  font-semibold
                "
              >
                Hire Me
              </a>
            </div>

            {/* SOCIALS */}

            <div className="mt-10">
              <SocialLinks />
            </div>
          </motion.div>

          {/* RIGHT CODE CARD */}

          <motion.div
            variants={fadeInUp}
            className="
              relative
              hidden
              lg:flex
              justify-center
            "
          >
            <div
              className="
                glass
                p-8
                rounded-3xl
                w-[420px]
                border
                border-white/10
              "
            >
              {/* WINDOW DOTS */}

              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-red-500 rounded-full" />

                <div className="w-3 h-3 bg-yellow-500 rounded-full" />

                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>

              {/* CODE */}

              <pre
                className="
                  text-sm
                  text-zinc-300
                  overflow-hidden
                  leading-8
                "
              >
{`const developer = {
  name: "Alif Afriza",

  role: "Frontend Developer",

  stack: [
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion"
  ],

  passion: "Modern UI/UX"
}`}
              </pre>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default HeroSection;