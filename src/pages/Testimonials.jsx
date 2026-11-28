import Footer from "../components/Footer";
import Header from "../components/Header";
import TestimonialFeatured from "../components/TestimonialFeatured";
import TestimonialsBottomSection from "../components/TestimonialsBottomSection";
import TestimonialsTitle from "../components/TestimonialsTitle";

const Testimonials = () => {
  return (
    <>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <TestimonialsTitle />

        {/* Featured Testimonials Section */}
        <TestimonialFeatured />

        {/*  Testimonials bottom Section  */}
        <TestimonialsBottomSection />
      </main>

      {/* Footer section */}
      <Footer />
    </>
  );
};

export default Testimonials;
