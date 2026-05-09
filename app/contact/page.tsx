import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import ContactForm from "@/components/common/ContactForm";

const ContactPage = () => {
  return (
    <section className="py-40">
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

export default ContactPage;