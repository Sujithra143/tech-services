import { useNavigate } from "react-router-dom";
import mobileImage from "../assets/images/mobileapp.jpg";
import Breadcrumb from "../components/Breadcrumb";
function MobileApplications() {
    const navigate = useNavigate();
    return (
        <section className="service-page">
            <Breadcrumb page="Mobile Applications" />

            <div className="service-hero">
                <div className="service-content">
                    <span>
                        MOBILE APPLICATION DEVELOPMENT
                    </span>
                    <h1>
                        Creating Powerful
                        <span>
                            Mobile Experiences
                        </span>
                    </h1>
                    <p>
                        Nexora develops high-performance Android
                        and iOS applications that help businesses
                        connect with customers and improve digital
                        experiences.
                        From concept to deployment, we build
                        secure, scalable, and user-friendly mobile
                        applications tailored to your business needs.
                    </p>
                    <p>
                        We handle the complete mobile app development lifecycle,
                        including strategy, UI/UX design, development, testing, deployment,
                        and ongoing support. Whether you need a customer-facing application,
                        enterprise mobility solution, or a customized business application,
                        we create solutions that align with your goals and market requirements.
                    </p>
                    <button>
                        Build Your App
                    </button>
                </div>
                <div className="service-image">
                    <img
                        src={mobileImage}
                        alt="Mobile Application Development"
                    />
                </div>
            </div>

            <div className="service-section">
                <h2>
                    Our Mobile App Development Services
                </h2>
                <p>
                    We create innovative mobile solutions that
                    deliver seamless experiences across devices.
                </p>
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>
                            Android Applications
                        </h3>
                        <p>
                            Custom Android apps with smooth performance,
                            modern UI design, and powerful features.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            iOS Applications
                        </h3>
                        <p>
                            Premium iPhone and iPad applications
                            built with secure and reliable technology.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Cross Platform Apps
                        </h3>
                        <p>
                            Build applications for multiple platforms
                            using efficient development frameworks.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            App Maintenance
                        </h3>
                        <p>
                            Continuous updates, security improvements,
                            and performance optimization.
                        </p>
                    </div>
                </div>
            </div>

            <div className="technology-section">
                <h2>
                    Mobile Technologies We Use
                </h2>
                <div className="tech-list">
                    <span>
                        Flutter
                    </span>
                    <span>
                        React Native
                    </span>
                    <span>
                        Kotlin
                    </span>
                    <span>
                        Swift
                    </span>
                    <span>
                        Firebase
                    </span>
                    <span>
                        Android Studio
                    </span>
                </div>
            </div>

            <div className="process-section">
                <h2>
                    Our App Development Process
                </h2>
                <div className="process-grid">
                    <div>
                        <h3>
                            01
                        </h3>
                        <p>
                            Idea & Planning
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
                            App Development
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
                    Build Your Next Mobile Application
                </h2>
                <p>
                    Transform your business idea into a
                    powerful mobile experience.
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
export default MobileApplications;