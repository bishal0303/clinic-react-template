import { useEffect, useState } from "react";
import AOS from "aos";

const FaqSection = () => {
  const FAQ_ITEMS = [
    {
      id: "01",
      delay: 150,
      question: "Donec sollicitudin molestie malesuada proin eget tortor?",
      answer:
        "Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Donec rutrum congue leo eget malesuada. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
    },
    {
      id: "02",
      delay: 200,
      question: "Sed porttitor lectus nibh vivamus magna justo?",
      answer:
        "Nulla porttitor accumsan tincidunt. Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Cras ultricies ligula sed magna dictum porta. Vivamus suscipit tortor eget felis porttitor volutpat.",
    },
    {
      id: "03",
      delay: 250,
      question: "Pellentesque habitant morbi tristique senectus?",
      answer:
        "Quisque velit nisi, pretium ut lacinia in, elementum id enim. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Donec sollicitudin molestie malesuada.",
    },
    {
      id: "04",
      delay: 300,
      question: "Lorem ipsum dolor sit amet consectetur adipiscing?",
      answer:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto.",
    },
    {
      id: "05",
      delay: 350,
      question: "Curabitur aliquet quam id dui posuere blandit?",
      answer:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati.",
    },
  ];

  //active item (ID) store and toggle [important>>>>>>>>>>]
  const [openIds, setOpenIds] = useState(["01"]);
  const [toggleVersion, setToggleVersion] = useState(0);

  useEffect(() => {
    requestAnimationFrame(() => AOS.refresh());
  }, [toggleVersion]);

  // faq Toggle control
  const handleToggle = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
    setToggleVersion((prev) => prev + 1);
  };

  return (
    <>
      <section id="faq" className="faq section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <div className="faq-wrapper">
                
                {FAQ_ITEMS.map(({ id, delay, question, answer }) => {
                  const isOpen = openIds.includes(id);

                  return (
                    <div
                      key={id}
                      className={`faq-item ${isOpen ? "faq-active" : ""}`}
                      data-aos="fade-up"
                      data-aos-delay={delay}
                    >
                      {/* faq section start */}
                      {/* Enter and space button also preventDefault support */}
                      <div
                        className="faq-header"
                        role="button"
                        tabIndex={0}
                        aria-expanded={isOpen}
                        onClick={() => handleToggle(id)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleToggle(id);
                          }
                        }}
                      >
                        <span className="faq-number">{id}</span>
                        <h4>{question}</h4>
                        <div className="faq-toggle">
                          <i
                            className={`bi ${isOpen ? "bi-dash" : "bi-plus"}`}
                          />
                        </div>
                      </div>

                      <div className="faq-content">
                        <div className="content-inner">
                          <p>{answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default FaqSection;
