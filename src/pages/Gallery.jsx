import Footer from "../components/Footer";
import GallerySection from "../components/GallerySection";
import GalleryTitle from "../components/GalleryTitle";
import Header from "../components/Header";

const Gallery = () => {
  return (
    <>
      {/* header section*/}
      <Header />

      <main className="main">
        {/* Page Title */}
        <GalleryTitle />

        {/* Gallery section */}
        <GallerySection />
      </main>
      <Footer />
    </>
  );
};

export default Gallery;
