import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="About Me"
          subtitle="Passionate frontend developer and Informatics Engineering student focused on building modern digital experiences."
        />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="glass p-8 rounded-3xl">
            <h3 className="text-3xl font-bold mb-6">
              Frontend Developer
            </h3>

            <p className="text-zinc-400 leading-relaxed">
              I am a semester 6 Informatics
              Engineering student passionate
              about frontend engineering,
              UI/UX design, and building
              premium web experiences using
              modern technologies like
              Next.js, TypeScript, and
              Tailwind CSS.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Flutter",
              "Flask",
            ].map((skill) => (
              <div
                key={skill}
                className="glass p-6 rounded-2xl text-center font-semibold hover:scale-105 transition-all duration-300"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;