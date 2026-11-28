import DoctorPageTitle from "../components/DoctorPageTitle";
import DoctorsSection from "../components/DoctorsSection";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Doctors = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <DoctorPageTitle />

        {/* Doctors section */}
        <DoctorsSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Doctors;
