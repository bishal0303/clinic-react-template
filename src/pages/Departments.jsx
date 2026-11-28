import DepartmentsSection from "../components/DepartmentsSection";
import DepartmentsTabSection from "../components/DepartmentsTabSection";
import DepPageTitle from "../components/DepPageTitle";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Departments = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <DepPageTitle />

        {/* Departments Tabs Section */}
        <DepartmentsTabSection />

        {/* Departments Section */}
        <DepartmentsSection />

      </main>

      {/* Footer section */}
      <Footer />
    </div>
  );
};

export default Departments;
