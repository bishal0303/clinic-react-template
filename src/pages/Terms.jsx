import Footer from "../components/Footer";
import Header from "../components/Header";
import TermsOfService from "../components/TermsOfService";
import TermsTitle from "../components/TermsTitle";

const Terms = () => {
  return (
    <>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <TermsTitle />

        {/* Terms Of Service Section */}
        <TermsOfService />
      </main>

      <Footer />
    </>
  );
};

export default Terms;
