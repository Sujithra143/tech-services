import { useNavigate } from "react-router-dom";
import webImage from "../assets/images/websiteimages.jpg";
import Breadcrumb from "../components/Breadcrumb";
function WebsiteDevelopment() {
    const navigate = useNavigate();
    return (
        <section className="service-page">
            <Breadcrumb page="Website Development" />

            <div className="service-hero">
                <div className="service-content">
                    <span>
                        WEBSITE DEVELOPMENT
                    </span>
                    <h1>
                        Building Powerful Digital
                        <span> Experiences For Businesses</span>
                    </h1>
                    <p>
                        We design and develop modern, responsive,
                        and high-performance websites that help
                        businesses establish a strong digital presence.
                        From corporate websites to advanced web
                        applications, Nexora creates scalable solutions
                        using the latest technologies.
                    </p>
                    <button>
                        Start Your Project
                    </button>
                </div>
                <div className="service-image">
                    <img
                        src={webImage}
                        alt="Website Development"
                    />
                </div>
            </div>

            <div className="service-section">
                <h2>
                    Our Website Development Services
                </h2>
                <p>
                    We create custom digital solutions designed
                    for performance, security and user experience.
                </p>
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>
                            Corporate Websites
                        </h3>
                        <p>
                            Professional websites that represent your
                            brand and improve customer engagement.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Web Applications
                        </h3>
                        <p>
                            Scalable web platforms with powerful
                            features and smooth user experience.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            E-Commerce Solutions
                        </h3>
                        <p>
                            Secure online stores with modern shopping
                            experiences.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            UI/UX Design
                        </h3>
                        <p>
                            Creative interfaces focused on usability
                            and customer satisfaction.
                        </p>
                    </div>
                </div>
            </div>

            <div className="technology-section">
                <h2>
                    Technologies We Use
                </h2>
                <div className="tech-list">
                    <span>React JS</span>
                    <span>Next JS</span>
                    <span>Node JS</span>
                    <span>MongoDB</span>
                    <span>MySQL</span>
                    <span>AWS</span>
                </div>
            </div>

            <div className="process-section">
                <h2>
                    Our Development Process
                </h2>
                <div className="process-grid">
                    <div>
                        <h3>
                            01
                        </h3>
                        <p>
                            Requirement Analysis
                        </p>
                    </div>
                    <div>
                        <h3>
                            02
                        </h3>
                        <p>
                            UI/UX Design
                        </p>
                    </div>
                    <div>
                        <h3>
                            03
                        </h3>
                        <p>
                            Development
                        </p>
                    </div>
                    <div>
                        <h3>
                            04
                        </h3>
                        <p>
                            Testing & Launch
                        </p>
                    </div>
                </div>
            </div>

            <div className="service-cta">
                <h2>
                    Ready To Build Your Website?
                </h2>
                <p>
                    Let's create a digital experience that
                    helps your business grow.
                </p>
                <button
                    className="contact-btn"
                    onClick={() => navigate("/contact")}
                >
                    Contact Us
                </button>
            </div>
        </section>
    )
}
export default WebsiteDevelopment;