import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import ContactForm from "@/components/common/ContactForm";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="Contact Me"
          subtitle="Let's collaborate and build something amazing together."
        />

        <div className="max-w-3xl mx-auto">
          <ContactForm />
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;