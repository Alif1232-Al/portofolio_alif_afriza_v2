"use client";

import Image from "next/image";

import { motion } from "framer-motion";

import Tilt from "react-parallax-tilt";

import GlassCard from "./GlassCard";

import { Project } from "@/types/project";

interface ProjectCardProps {
  project: Project;
}

const ProjectCard = ({
  project,
}: ProjectCardProps) => {
  return (
    <Tilt
      glareEnable
      glareMaxOpacity={0.2}
      scale={1.02}
      transitionSpeed={1500}
    >
      <motion.div
        whileHover={{
          y: -10,
        }}
        transition={{
          duration: 0.3,
        }}
      >
        <GlassCard className="overflow-hidden">
          {/* PROJECT IMAGE */}

          <div className="relative h-52 rounded-2xl overflow-hidden mb-6">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>

          {/* PROJECT TITLE */}

          <h3 className="text-2xl font-bold mb-4">
            {project.title}
          </h3>

          {/* DESCRIPTION */}

          <p className="text-zinc-400 leading-relaxed">
            {project.description}
          </p>

          {/* TECH STACK */}

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tech.map((item) => (
              <span
                key={item}
                className="
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  bg-white/5
                  border
                  border-white/10
                "
              >
                {item}
              </span>
            ))}
          </div>

          {/* BUTTONS */}

          <div className="flex gap-4 mt-6">
            <a
              href={project.demo}
              target="_blank"
              className="
                px-4
                py-2
                rounded-full
                bg-violet-600
                text-white
                hover:scale-105
                active:scale-95
                transition-all
                duration-300
              "
            >
              Live Demo
            </a>

            <a
              href={project.github}
              target="_blank"
              className="
                px-4
                py-2
                rounded-full
                border
                border-white/10
                hover:bg-white/5
                hover:scale-105
                active:scale-95
                transition-all
                duration-300
              "
            >
              GitHub
            </a>
          </div>
        </GlassCard>
      </motion.div>
    </Tilt>
  );
};

export default ProjectCard;