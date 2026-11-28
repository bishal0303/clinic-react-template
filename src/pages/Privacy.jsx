import Footer from "../components/Footer";
import Header from "../components/Header";
import PrivacySection from "../components/PrivacySection";
import PrivacyTitle from "../components/PrivacyTitle";

const Privacy = () => {
  return (
    <>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <PrivacyTitle />

        {/* Terms Of Service Section */}
        <PrivacySection />
      </main>

      <Footer />
    </>
  );
};

export default Privacy;
