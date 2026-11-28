import Footer from "../components/Footer";
import Header from "../components/Header";
import ServiceDetailsTitle from "../components/ServiceDetailsTitle";
import ServiceDetailsTwoSection from "../components/ServiceDetailsTwoSection";

const ServiceDetails = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <ServiceDetailsTitle />

        {/* Service Details 2 Section */}
        <ServiceDetailsTwoSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default ServiceDetails;

// I will do this page dynamic for every single service in future for job profile
