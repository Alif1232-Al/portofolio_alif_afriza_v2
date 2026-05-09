import Container from "@/components/common/Container";

import MagneticButton from "@/components/buttons/MagneticButton";

const CTASection = () => {
  return (
    <section className="py-32">
      <Container>
        <div
          className="
            glass
            rounded-[40px]
            p-12
            md:p-20
            text-center
            relative
            overflow-hidden
            border
            border-white/10
          "
        >
          {/* BACKGROUND GLOW */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-violet-500/10
              via-blue-500/10
              to-cyan-500/10
            "
          />

          {/* CONTENT */}

          <div className="relative z-10">
            {/* TITLE */}

            <h2
              className="
                text-4xl
                md:text-6xl
                font-bold
                leading-tight
              "
            >
              Let’s build something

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
                {" "}
                amazing
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                text-zinc-400
                mt-6
                max-w-2xl
                mx-auto
                text-lg
                leading-relaxed
              "
            >
              Open for freelance projects,
              collaborations, and premium
              website development using
              modern technologies like
              Next.js, TypeScript, and
              Tailwind CSS.
            </p>

            {/* BUTTONS */}

            <div
              className="
                mt-10
                flex
                flex-col
                sm:flex-row
                items-center
                justify-center
                gap-5
              "
            >
              {/* CONTACT BUTTON */}

              <a
                href="#contact"
              >
                <MagneticButton>
                  Contact Me
                </MagneticButton>
              </a>

              {/* WHATSAPP BUTTON */}

              <a
                href="https://wa.me/6287714049348"
                target="_blank"
                className="
                  px-8
                  py-4
                  rounded-full
                  border
                  border-white/10
                  hover:bg-white/5
                  transition-all
                  duration-300
                  hover:scale-105
                  active:scale-95
                  font-semibold
                "
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;