import cloudImage from "../assets/images/cloudimages.jpg";
import Breadcrumb from "../components/Breadcrumb";
function CloudServices() {
    return (
        <section className="service-page">
            <Breadcrumb page="Cloud Services" />
            <div className="service-hero">
                <div className="service-content">
                    <span className="service-tag">
                        CLOUD SERVICES
                    </span>
                    <h1>
                        Secure & Scalable
                        <span>
                            Cloud Solutions
                        </span>
                    </h1>
                    <p>
                        We provide reliable cloud solutions that help
                        businesses improve performance, security,
                        and scalability with modern cloud technologies.
                    </p>
                    <p>
                        We provide end-to-end cloud services including
                        cloud migration, cloud infrastructure management,
                        application deployment, data storage solutions,
                        and cloud security.Our team helps businesses leverage
                        powerful cloud technologies to create flexible
                        and future-ready digital environments.
                    </p>
                    <p>
                        From startups to enterprise organizations, we design
                        cloud platforms that support business growth, improve
                        collaboration, and ensure high availability.
                        By combining automation, security best practices,
                        and advanced cloud strategies, Nexora helps
                        businesses stay competitive in the evolving digital landscape.
                    </p>
                    <button className="service-btn">
                        Get Started
                    </button>
                </div>
                <div className="service-image">
                    <img
                        src={cloudImage}
                        alt="Cloud Services"
                    />
                </div>
            </div>
            <div className="service-features">
                <h2>
                    Powerful Cloud Solutions For Modern Businesses
                </h2>
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>
                            Cloud Migration
                        </h3>
                        <p>
                            Seamlessly move your applications,
                            databases, and infrastructure to secure
                            cloud platforms.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Cloud Security
                        </h3>
                        <p>
                            Protect your business data with advanced
                            security practices and monitoring solutions.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Scalable Infrastructure
                        </h3>
                        <p>
                            Build flexible cloud environments that
                            grow according to your business needs.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Cloud Management
                        </h3>
                        <p>
                            Monitor and optimize your cloud systems
                            for better performance.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default CloudServices;