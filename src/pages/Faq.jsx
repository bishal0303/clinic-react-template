import FaqSection from "../components/FaqSection";
import FaqTitle from "../components/FaqTitle";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Faq = () => {
  return (
    <>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <FaqTitle />

        {/* Faq section */}
        <FaqSection />
      </main>

      {/* Footer section */}
      <Footer />
    </>
  );
};

export default Faq;
