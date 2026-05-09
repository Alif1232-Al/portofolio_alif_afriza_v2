"use client";

import Link from "next/link";

import {
  Github,
  Instagram,
  MessageCircle,
} from "lucide-react";

import { socials } from "@/data/socials";

const SocialLinks = () => {
  return (
    <div className="flex items-center gap-4">
      <Link
        href={socials.github}
        target="_blank"
        className="glass p-4 rounded-full hover:scale-110 transition-all duration-300"
      >
        <Github size={20} />
      </Link>

      <Link
        href={socials.instagram}
        target="_blank"
        className="glass p-4 rounded-full hover:scale-110 transition-all duration-300"
      >
        <Instagram size={20} />
      </Link>

      <Link
        href={socials.whatsapp}
        target="_blank"
        className="glass p-4 rounded-full hover:scale-110 transition-all duration-300"
      >
        <MessageCircle size={20} />
      </Link>
    </div>
  );
};

export default SocialLinks;