import CallToAction from "../components/CallToAction";
import FeaturedDepartments from "../components/FeaturedDepartments";
import FeaturedServices from "../components/FeaturedServices";
import FindADoctor from "../components/FindADoctor";
import Footer from "../components/Footer";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import HomeAbout from "../components/HomeAbout";

const Home = () => {
  return (
    <div>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* hero section */}
        <HeroSection />

        {/* home about section */}
        <HomeAbout />

        {/* Featured Departments section */}
        <FeaturedDepartments />

        {/* Featured Services section */}
        <FeaturedServices />

        {/* Find A Doctor section */}
        <FindADoctor />

        {/* Call To Action section */}
        <CallToAction />
        
      </main>

        {/* Footer section */}
        <Footer />

    </div>
  );
};

export default Home;
