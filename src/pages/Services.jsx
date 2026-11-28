import Footer from "../components/Footer";
import Header from "../components/Header";
import ServicePageTitle from "../components/ServicePageTitle";
import ServicesSection from "../components/ServicesSection";

const Services = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <ServicePageTitle />

        {/* Services Section */}
        <ServicesSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Services;
