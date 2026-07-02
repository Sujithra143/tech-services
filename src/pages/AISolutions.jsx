import { Link } from "lucide-react";
import aiImage from "../assets/images/aiimage.jpg";
import Breadcrumb from "../components/Breadcrumb";
import { useNavigate } from "react-router-dom";
function AISolutions() {
    const navigate = useNavigate();
    return (
        <section className="service-page">
            <Breadcrumb
                page="Artificial Intelligence"
            />

            <div className="service-hero">
                <div className="service-content">
                    <span>
                        AI SOLUTIONS
                    </span>
                    <h1>
                        Transforming Businesses With
                        <span>
                            Artificial Intelligence
                        </span>
                    </h1>
                    <p>
                        Nexora develops intelligent AI solutions
                        that automate processes, improve decision
                        making, and help businesses achieve higher
                        efficiency.
                        We combine machine learning, automation,
                        and advanced analytics to create smarter
                        digital experiences.
                    </p>
                    <p>
                        Nexora develops intelligent AI solutions that
                        automate processes, improve decision-making,
                        and help businesses achieve higher efficiency.
                        We combine machine learning, automation,
                        and advanced analytics to create smarter
                        digital experiences that drive growth and innovation.
                        <p>
                            Our AI solutions help organizations transform
                            complex business operations into simple, efficient,
                            and data-driven workflows. From intelligent chatbots
                            and predictive analytics to AI-powered automation systems,
                            we build solutions that reduce manual effort, enhance productivity,
                            and deliver valuable business insights.
                        </p>
                        <p>
                            By integrating modern AI technologies with industry-specific requirements,
                            Nexora enables businesses to make faster decisions,
                            improve customer experiences, and stay ahead in the digital era.
                            Our scalable and secure AI solutions are designed to adapt, grow,
                            and create measurable impact for startups, enterprises, and growing organizations.
                        </p>
                    </p>

                    <button>
                        Explore AI Solutions
                    </button>
                </div>
                <div className="service-image">
                    <img
                        src={aiImage}
                        alt="AI Solutions"
                    />
                </div>
            </div>

            <div className="service-section">
                <h2>
                    Our AI Development Services
                </h2>
                <p>
                    Powerful AI solutions designed to solve
                    complex business challenges.
                </p>
                <div className="feature-grid">
                    <div className="feature-card">
                        <h3>
                            AI Automation
                        </h3>
                        <p>
                            Automate repetitive tasks and improve
                            business productivity using intelligent
                            automation systems.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Machine Learning
                        </h3>
                        <p>
                            Build predictive models that analyze data
                            and provide valuable business insights.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            AI Chatbots
                        </h3>
                        <p>
                            Create smart conversational assistants
                            to improve customer support experiences.
                        </p>
                    </div>
                    <div className="feature-card">
                        <h3>
                            Data Analytics
                        </h3>
                        <p>
                            Convert business data into meaningful
                            insights using AI-powered analytics.
                        </p>
                    </div>
                </div>
            </div>

            <div className="technology-section">
                <h2>
                    AI Technologies We Use
                </h2>
                <div className="tech-list">
                    <span>
                        Python
                    </span>
                    <span>
                        TensorFlow
                    </span>
                    <span>
                        OpenAI
                    </span>
                    <span>
                        Machine Learning
                    </span>
                    <span>
                        Deep Learning
                    </span>
                    <span>
                        Cloud AI
                    </span>
                </div>
            </div>

            <div className="process-section">
                <h2>
                    Our AI Development Process
                </h2>
                <div className="process-grid">
                    <div>
                        <h3>
                            01
                        </h3>
                        <p>
                            Business Analysis
                        </p>
                    </div>
                    <div>
                        <h3>
                            02
                        </h3>
                        <p>
                            Data Processing
                        </p>
                    </div>
                    <div>
                        <h3>
                            03
                        </h3>
                        <p>
                            AI Model Development
                        </p>
                    </div>
                    <div>
                        <h3>
                            04
                        </h3>
                        <p>
                            Deployment & Optimization
                        </p>
                    </div>
                </div>
            </div>

            <div className="service-cta">
                <h2>
                    Build Smarter Solutions With AI
                </h2>
                <p>
                    Let artificial intelligence transform
                    your business operations.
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
export default AISolutions;