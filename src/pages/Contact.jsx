import ContactPageTitle from "../components/ContactPageTitle";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Contact = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <ContactPageTitle />

        {/* Contact section */ }
        <ContactSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Contact;
