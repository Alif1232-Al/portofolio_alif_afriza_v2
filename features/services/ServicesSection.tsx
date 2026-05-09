import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import { services } from "@/data/services";

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="Services"
          subtitle="Professional services for building modern and scalable digital products."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="glass p-8 rounded-3xl hover:scale-[1.02] transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-zinc-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default ServicesSection;