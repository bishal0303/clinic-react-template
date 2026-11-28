import { useEffect, useState } from "react";
import Aos from "aos";

const DEPARTMENTS = [
  {
    id: "neurology",
    label: "Neurology",
    delay: 100,
    title: "Neurological Sciences Department",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    image: "assets/img/health/neurology-3.webp",
    services: [
      {
        icon: "fas fa-brain",
        title: "Brain Monitoring",
        description:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
      },
      {
        icon: "fas fa-wave-square",
        title: "EEG Testing",
        description:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia.",
      },
      {
        icon: "fas fa-stethoscope",
        title: "Neurological Exam",
        description:
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
      },
      {
        icon: "fas fa-file-medical",
        title: "Treatment Plans",
        description:
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis.",
      },
    ],
  },
  {
    id: "surgery",
    label: "Surgery",
    delay: 150,
    title: "Surgical Services Department",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
    image: "assets/img/health/surgery-2.webp",
    services: [
      {
        icon: "fas fa-cut",
        title: "Minimally Invasive",
        description:
          "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.",
      },
      {
        icon: "fas fa-tools",
        title: "Advanced Procedures",
        description:
          "Consectetur, adipisci velit, sed quia non numquam eius modi tempora.",
      },
      {
        icon: "fas fa-shield-alt",
        title: "Safe Operations",
        description:
          "Incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
      },
      {
        icon: "fas fa-clock",
        title: "Recovery Support",
        description:
          "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis.",
      },
    ],
  },
  {
    id: "dental",
    label: "Dental Care",
    delay: 200,
    title: "Dental Care Department",
    description:
      "Suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae.",
    image: "assets/img/health/dermatology-1.webp",
    services: [
      {
        icon: "far fa-smile",
        title: "Oral Health",
        description:
          "Consequatur aut perferendis doloribus asperiores repellat tempore.",
      },
      {
        icon: "fas fa-tooth",
        title: "Teeth Cleaning",
        description:
          "Et harum quidem rerum facilis est et expedita distinctio nam libero.",
      },
      {
        icon: "fas fa-star",
        title: "Cosmetic Dentistry",
        description:
          "Tempore cum soluta nobis est eligendi optio cumque nihil impedit quo minus.",
      },
      {
        icon: "fas fa-cog",
        title: "Orthodontics",
        description:
          "Id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
      },
    ],
  },
  {
    id: "ophthalmology",
    label: "Ophthalmology",
    delay: 250,
    title: "Ophthalmology Department",
    description:
      "Omnis dolor repellendus temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae.",
    image: "assets/img/health/pediatrics-4.webp",
    services: [
      {
        icon: "fas fa-eye",
        title: "Vision Testing",
        description:
          "Sint et voluptatum sint quia dolor sit amet consectetur adipiscing elit.",
      },
      {
        icon: "fas fa-camera",
        title: "Retinal Imaging",
        description:
          "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut.",
      },
      {
        icon: "fas fa-bolt",
        title: "Laser Surgery",
        description:
          "Enim ad minim veniam quis nostrud exercitation ullamco laboris nisi.",
      },
      {
        icon: "fas fa-prescription-bottle",
        title: "Eye Care Plans",
        description:
          "Ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit.",
      },
    ],
  },
  {
    id: "cardiology",
    label: "Cardiology",
    delay: 300,
    title: "Cardiology Department",
    description:
      "In voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt.",
    image: "assets/img/health/cardiology-3.webp",
    services: [
      {
        icon: "fas fa-heartbeat",
        title: "Heart Monitoring",
        description:
          "Mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error.",
      },
      {
        icon: "fas fa-chart-line",
        title: "ECG Analysis",
        description:
          "Sit voluptatem accusantium doloremque laudantium totam rem aperiam.",
      },
      {
        icon: "fas fa-tint",
        title: "Blood Tests",
        description:
          "Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae.",
      },
      {
        icon: "fas fa-shield-heart",
        title: "Preventive Care",
        description:
          "Vitae dicta sunt explicabo nemo enim ipsam voluptatem quia voluptas sit.",
      },
    ],
  },
];

const DepartmentsTabSection = () => {
  // main logic
  const [activeId, setActiveId] = useState("neurology");

  const activeDepartment =
    DEPARTMENTS.find((dept) => dept.id === activeId) || DEPARTMENTS[0];

  useEffect(() => {
    const frame = requestAnimationFrame(() => Aos.refreshHard());
    return () => cancelAnimationFrame(frame);
  }, [activeId]);

  return (
    <>
      <section id="departments-tabs" className="departments-tabs section">
        <div className="container" data-aos="fade-up" data-aos-delay={100}>
          <div className="medical-specialties">
            <div className="row">
              <div className="col-12">
                {/* navigation tab */}
                <div className="specialty-navigation">
                  <div
                    className="nav nav-pills d-flex"
                    id="specialty-tabs"
                    role="tablist"
                    data-aos="fade-up"
                    data-aos-delay={400}
                  >
                    {/*navigation mapping*/}
                    {DEPARTMENTS.map(({ id, label }) => {
                      const isActive = activeId === id;

                      return (
                        <a
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`nav-link department-tab ${isActive ? " active" : ""}`}
                          onClick={() => setActiveId(id)}
                        >
                          {label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="col-12">
                <div
                  className="tab-content department-content"
                  id="specialty-content"
                  data-aos="fade-up"
                  data-aos-delay={500}
                >
                  <div
                    className="tab-pane fade show active"
                    id={activeDepartment.id}
                    role="tabpanel"
                    aria-labelledby="neurology-tab"
                  >
                    {/* inner content delay and #css:3271>hover */}
                    <div
                      key={activeDepartment.id}
                      className="row department-layout"
                      data-aos="fade-up"
                      data-aos-delay={300}
                    >
                      <div className="col-lg-4 order-lg-2">
                        <div className="department-image">
                          <img
                            src={activeDepartment.image}
                            alt={`${activeDepartment.label} Department`}
                            className="img-fluid"
                          />
                        </div>
                      </div>
                      <div className="col-lg-8 order-lg-1">
                        <div className="department-info">
                          <h2 className="department-title">
                            {activeDepartment.title}
                          </h2>
                          <p className="department-description">
                            {activeDepartment.description}
                          </p>

                          {/* inner icon, title and  description  */}
                          <div className="row mt-4">
                            {activeDepartment.services.map((service) => (
                              <div key={service.title} className="col-md-6">
                                <div className="service-item">
                                  <div className="service-icon">
                                    <i className={service.icon} />
                                  </div>
                                  <div className="service-content">
                                    <h4>{service.title}</h4>
                                    <p>{service.description}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DepartmentsTabSection;
