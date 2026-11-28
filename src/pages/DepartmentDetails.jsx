import DepartmentDetailsSection from "../components/DepartmentDetailsSection";
import DepartmentDetailsTitle from "../components/DepartmentDetailsTitle";
import Footer from "../components/Footer";
import Header from "../components/Header";

const DepartmentDetails = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <DepartmentDetailsTitle />

        {/* Department Details Section */}
        <DepartmentDetailsSection />
      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default DepartmentDetails;
