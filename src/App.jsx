import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Departments from "./pages/Departments";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Contact from "./pages/Contact";
import DepartmentDetails from "./pages/DepartmentDetails";
import ServiceDetails from "./pages/ServiceDetails";
import Appointment  from "./pages/Appointment";
import Testimonials  from "./pages/Testimonials";
import Faq  from "./pages/Faq";
import Gallery  from "./pages/Gallery";
import Terms  from "./pages/Terms";
import Privacy  from "./pages/Privacy";
import Page404  from "./pages/Page404";
function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/about" Component={About} />
          <Route path="/departments" Component={Departments} />
          <Route path="/services" Component={Services} />
          <Route path="/doctors" Component={Doctors} />
          <Route path="/contact" Component={Contact} />
          <Route path="/department-details" Component={DepartmentDetails} />
          <Route path="/service-details" Component={ServiceDetails} />
          <Route path="/appointment" Component={Appointment} />
          <Route path="/testimonials" Component={Testimonials} />
          <Route path="/faq" Component={Faq} />
          <Route path="/gallery" Component={Gallery} />
          <Route path="/terms" Component={Terms} />
          <Route path="/privacy" Component={Privacy} />
          <Route path="/404" Component={Page404} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
