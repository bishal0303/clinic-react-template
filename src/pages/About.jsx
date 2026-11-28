import AboutSection from "../components/AboutSection";
import PageTitle from "../components/PageTitle";
import Footer from "../components/Footer";
import Header from "../components/Header";

const About = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <PageTitle />

        {/* Page Title */}
        <AboutSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default About;
