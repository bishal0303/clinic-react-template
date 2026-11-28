import { useEffect } from "react";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";

import AOS from "aos";
import "aos/dist/aos.css";

const galleryItems = [
  {
    id: 1,
    src: "assets/img/gallery/gallery-1.webp",
    title: "Gallery 1",
    alt: "Gallery image 1",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 2,
    src: "assets/img/gallery/gallery-2.webp",
    title: "Gallery 2",
    alt: "Gallery image 2",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 3,
    src: "assets/img/gallery/gallery-3.webp",
    title: "Gallery 3",
    alt: "Gallery image 3",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 4,
    src: "assets/img/gallery/gallery-4.webp",
    title: "Gallery 4",
    alt: "Gallery image 4",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 5,
    src: "assets/img/gallery/gallery-5.webp",
    title: "Gallery 5",
    alt: "Gallery image 5",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 6,
    src: "assets/img/gallery/gallery-6.webp",
    title: "Gallery 6",
    alt: "Gallery image 6",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 7,
    src: "assets/img/gallery/gallery-7.webp",
    title: "Gallery 7",
    alt: "Gallery image 7",
    detailsUrl: "gallery-single.html",
  },
  {
    id: 8,
    src: "assets/img/gallery/gallery-8.webp",
    title: "Gallery 8",
    alt: "Gallery image 8",
    detailsUrl: "gallery-single.html",
  },
];

const GallerySection = () => {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
    const lightbox = GLightbox({ selector: ".glightbox" });

    return () => {
      lightbox.destroy();
    };
  }, []);

  return (
    <>
      <div id="gallery" className="gallery section">
        <div
          className="container-fluid"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div className="row gy-4 justify-content-center">
            {galleryItems.map((item) => (
              <div key={item.id} className="col-xl-3 col-lg-4 col-md-6">
                <div className="gallery-item h-100">
                  <img src={item.src} className="img-fluid" alt={item.alt} />
                  <div className="gallery-links d-flex align-items-center justify-content-center">
                    <a
                      href={item.src}
                      title={item.title}
                      className="glightbox preview-link"
                    >
                      <i className="bi bi-arrows-angle-expand" />
                    </a>
                    <a href={item.detailsUrl} className="details-link">
                      <i className="bi bi-link-45deg" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default GallerySection;

{
  /* <section id="gallery" className="gallery section">
        <div
          className="container-fluid"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          <div className="row gy-4 justify-content-center">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="gallery-item h-100">
                <img
                  src="assets/img/gallery/gallery-1.webp"
                  className="img-fluid"
                  alt=""
                />
                <div className="gallery-links d-flex align-items-center justify-content-center">
                  <a
                    href="assets/img/gallery/gallery-1.webp"
                    title="Gallery 1"
                    className="glightbox preview-link"
                  >
                    <i className="bi bi-arrows-angle-expand" />
                  </a>
                  <a href="gallery-single.html" className="details-link">
                    <i className="bi bi-link-45deg" />
                  </a>
                </div>
              </div>
            </div>




          </div>
        </div>
      </section>
    </div> */
}
