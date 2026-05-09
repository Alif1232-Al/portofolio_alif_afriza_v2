"use client";

import Link from "next/link";

import { useState } from "react";

import {
  Menu,
  X,
} from "lucide-react";

import { motion } from "framer-motion";

import { NAV_LINKS } from "@/lib/constants";

const Navbar = () => {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      {/* NAVBAR */}

      <header
        className="
          fixed
          top-6
          left-1/2
          -translate-x-1/2
          z-50
          w-[90%]
          max-w-4xl
        "
      >
        <nav
          className="
            backdrop-blur-2xl
            bg-white/10
            border
            border-white/10
            rounded-full
            px-6
            py-5
            flex
            items-center
            justify-between
            shadow-2xl
          "
        >
          {/* LOGO */}

          <Link
            href="/"
            className="
              flex
              items-center
              text-3xl
              md:text-4xl
              font-black
              tracking-tight
              select-none
            "
          >
            <span
              className="
                bg-gradient-to-r
                from-violet-500
                via-blue-500
                to-cyan-400
                bg-clip-text
                text-transparent
              "
            >
              Alif
            </span>

            <span className="text-zinc-200">
              .dev
            </span>
          </Link>

          {/* DESKTOP MENU */}

          <div
            className="
              hidden
              md:flex
              items-center
              gap-10
            "
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="
                  text-zinc-300
                  hover:text-white
                  transition-all
                  duration-300
                  hover:scale-105
                "
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* MOBILE BUTTON */}

          <button
            onClick={() =>
              setOpen(!open)
            }
            className="
              md:hidden
              text-white
              transition-all
              duration-300
            "
          >
            {open ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>
        </nav>

        {/* MOBILE MENU */}

        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              md:hidden
              mt-4
              backdrop-blur-2xl
              bg-white/10
              border
              border-white/10
              rounded-3xl
              p-6
              flex
              flex-col
              gap-6
              shadow-2xl
            "
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() =>
                  setOpen(false)
                }
                className="
                  text-zinc-200
                  text-lg
                  hover:text-white
                  transition-all
                  duration-300
                "
              >
                {link.name}
              </Link>
            ))}
          </motion.div>
        )}
      </header>
    </>
  );
};

export default Navbar;