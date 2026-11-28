import Footer from "../components/Footer";
import Header from "../components/Header";
import Section404 from "../components/Section404";
import Title404 from "../components/Title404";

const Page404 = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <Title404 />

        {/* Contact section */}
        <Section404 />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Page404;
