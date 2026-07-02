import "./about.css";
import aboutteam from "../assets/images/about-team.webp";
import abouthero from "../assets/images/abouthero.jpg";
import aboutweb from "../assets/images/aboutweb.jpg";
import aboutmobile from "../assets/images/aboutmobile.jpg";
import aboutai from "../assets/images/aboutai.jpg";
import aboutcloud from "../assets/images/aboutcloud.jpg";
import mission from "../assets/images/mission.jpg";
import vision from "../assets/images/vision.jpg";

function AboutUs() {
    return (
        <section className="about-page">

            <div className="about-hero">
                <div className="about-hero-content">
                    <span>ABOUT NEXORA</span>
                    <h1>
                        Building Digital Solutions
                        <br />
                        That Create Business Impact
                    </h1>
                    <p>
                        Nexora is a technology solutions company
                        helping businesses accelerate digital transformation
                        through innovative Website Development,
                        Artificial Intelligence, Mobile Applications and Cloud Technologies.
                    </p>
                    <button>
                        Explore Our Solutions
                    </button>
                </div>
                <div className="about-hero-image">
                    <img
                        src={abouthero}
                        alt="technology team"
                    />
                </div>
            </div>

            <div className="who-section">
                <div className="who-image">
                    <img
                        src={aboutteam}
                        alt="team"
                    />
                </div>
                <div className="who-content">
                    <h2>
                        Who We Are
                    </h2>
                    <p>
                        At Nexora, we combine technology, creativity,
                        and business understanding to build digital
                        products that solve real-world challenges.
                    </p>
                    <p>
                        Our team works with startups, enterprises,
                        and growing businesses to create secure,
                        scalable and high-performance solutions.
                    </p>
                    <p>
                        From designing modern websites to developing
                        AI-powered applications and cloud platforms,
                        we deliver complete digital transformation solutions.
                    </p>
                    <p>
                        At Nexora, we are a technology-driven digital solutions
                        company focused on helping businesses transform their ideas
                        into powerful digital experiences. We combine innovation,
                        creativity, and advanced technologies to build solutions
                        that create real business value.
                        <p>
                            Our team works closely with startups, enterprises,
                            and growing organizations to understand their unique
                            challenges and deliver secure, scalable, and high-performance
                            digital products. From concept and strategy to design, development,
                            and deployment, we provide end-to-end technology solutions that
                            support long-term growth.
                        </p>
                        <p>
                            With a strong focus on quality, innovation, and reliability,
                            Nexora bridges the gap between technology and business goals
                            by delivering solutions that are flexible, future-ready,
                            and built for success.
                        </p>
                    </p>
                </div>
            </div>

            <div className="mission-section">
                <div className="mission-card">
                    <img
                        src={mission}
                    />
                    <h2>
                        Our Mission
                    </h2>
                    <p>
                        To empower businesses with innovative
                        technology solutions that improve efficiency,
                        customer experience and business growth.
                    </p>
                </div>
                <div className="mission-card">
                    <img
                        src={vision}
                    />
                    <h2>
                        Our Vision
                    </h2>
                    <p>
                        To become a trusted global technology partner
                        delivering impactful digital experiences.
                    </p>
                </div>
            </div>

            <div className="expertise">
                <h2>
                    Our Technology Expertise
                </h2>
                <div className="expert-grid">
                    <div className="expert-card">
                        <img
                            src={aboutweb}
                        />
                        <h3>
                            Website Development
                        </h3>
                        <p>
                            Creating responsive websites and powerful
                            web applications using modern technologies.
                        </p>
                    </div>
                    <div className="expert-card">
                        <img
                            src={aboutai}
                        />
                        <h3>
                            Artificial Intelligence
                        </h3>
                        <p>
                            Building intelligent AI solutions,
                            automation systems and smart applications.
                        </p>
                    </div>
                    <div className="expert-card">
                        <img
                            src={aboutmobile}
                        />
                        <h3>
                            Mobile Applications
                        </h3>
                        <p>
                            Developing intuitive Android and iOS
                            applications with excellent user experience.
                        </p>
                    </div>
                    <div className="expert-card">
                        <img
                            src={aboutcloud}
                        />
                        <h3>
                            Cloud Services
                        </h3>
                        <p>
                            Providing secure, scalable and reliable
                            cloud infrastructure solutions.
                        </p>
                    </div>
                </div>
            </div>

            <div className="process">
                <h2>
                    How We Work
                </h2>
                <div className="process-grid">
                    <div>
                        <h1>
                            01
                        </h1>
                        <h3>
                            Discover
                        </h3>
                        <p>
                            Understanding business goals and requirements.
                        </p>
                    </div>
                    <div>
                        <h1>
                            02
                        </h1>
                        <h3>
                            Design
                        </h3>
                        <p>
                            Creating user-focused digital experiences.
                        </p>
                    </div>
                    <div>
                        <h1>
                            03
                        </h1>
                        <h3>
                            Develop
                        </h3>
                        <p>
                            Building scalable technology solutions.
                        </p>
                    </div>
                    <div>
                        <h1>
                            04
                        </h1>
                        <h3>
                            Deliver
                        </h3>
                        <p>
                            Launching secure and optimized products.
                        </p>
                    </div>
                </div>
            </div>

            <div className="about-stats">
                <div>
                    <h1>
                        25+
                    </h1>
                    <p>
                        Years Experience
                    </p>
                </div>
                <div>
                    <h1>
                        1000+
                    </h1>
                    <p>
                        Projects Completed
                    </p>
                </div>
                <div>
                    <h1>
                        500+
                    </h1>
                    <p>
                        Happy Clients
                    </p>
                </div>
                <div>
                    <h1>
                        50+
                    </h1>
                    <p>
                        Technology Experts
                    </p>
                </div>
            </div>
        </section>
    )
}
export default AboutUs;