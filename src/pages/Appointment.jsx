import AppointmentTitle from "../components/AppointmentTitle";
import AppointmnetSection from "../components/AppointmnetSection";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Appointment = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <AppointmentTitle />

        {/* Appointmnet section */}
        <AppointmnetSection />

      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Appointment;
