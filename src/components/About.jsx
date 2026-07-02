import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import aboutImage from "../assets/images/aboutus.png";
import { Link } from "react-router-dom";
function Counter({ number, suffix, startCounter }) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (!startCounter) return;
        let start = 0;
        const duration = 2000;
        const increment = number / (duration / 20);
        const timer = setInterval(() => {
            start += increment;
            if (start >= number) {
                setCount(number);
                clearInterval(timer);
            }
            else {
                setCount(Math.floor(start));
            }
        }, 20);
        return () => clearInterval(timer);
    }, [startCounter, number]);
    return (
        <span>
            {count}{suffix}
        </span>
    )
}
function AboutUs() {
    const aboutRef = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                }
            },
            {
                root: null,
                rootMargin: "0px 0px -100px 0px",
                threshold: 0
            }
        );
        if (aboutRef.current) {
            observer.observe(aboutRef.current);
        }
        return () => observer.disconnect();
    }, []);
    return (
        <section
            id="about"
            className="about-section"
            ref={aboutRef}
        >
            <div className="about-container">

                <div className="about-left">
                    <motion.div
                        className="about-image-box"
                        initial={{
                            opacity: 0,
                            x: -80
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0
                        }}
                        transition={{
                            duration: 0.8
                        }}
                    >
                        <img
                            src={aboutImage}
                            alt="Nexora Technology"
                        />
                        <div className="floating-card card1">
                            Website Development
                        </div>
                        <div className="floating-card card2">
                            Artificial Intelligence
                        </div>
                        <div className="floating-card card3">
                            Cloud Solutions
                        </div>
                    </motion.div>

                    <div className="about-stats">
                        <div className="stat-card">
                            <h3>
                                <Counter
                                    number={25}
                                    suffix="+"
                                    startCounter={visible}
                                />
                            </h3>
                            <p>
                                Years Experience
                            </p>
                        </div>
                        <div className="stat-card">
                            <h3>
                                <Counter
                                    number={500}
                                    suffix="+"
                                    startCounter={visible}
                                />
                            </h3>
                            <p>
                                Projects Delivered
                            </p>
                        </div>
                        <div className="stat-card">
                            <h3>
                                <Counter
                                    number={100}
                                    suffix="+"
                                    startCounter={visible}
                                />
                            </h3>
                            <p>
                                Business Partners
                            </p>
                        </div>
                    </div>
                </div>

                <motion.div
                    className="about-content"
                    initial={{
                        opacity: 0,
                        x: 80
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}
                    transition={{
                        duration: 0.8
                    }}
                >
                    <span className="about-tag">
                        ABOUT NEXORA
                    </span>
                    <h2>
                        Transforming Ideas Into
                        <span>
                            Powerful Digital Experiences
                        </span>
                    </h2>
                    <p>
                        Nexora is a technology solutions company helping
                        businesses accelerate digital transformation through
                        innovative and scalable solutions.
                        <br />
                        Our expertise includes Website Development,
                        Artificial Intelligence,
                        Mobile Applications,
                        Cloud Computing,
                        and Enterprise Digital Solutions.
                    </p>
                    <p>
                        We combine creativity, engineering excellence and
                        modern technologies to build secure digital products
                        that improve efficiency, customer experience and
                        business growth.
                    </p>
                    <p>
                        With a strong focus on quality, innovation, and reliability,
                        Nexora bridges the gap between technology and business goals
                        by delivering solutions that are flexible, future-ready,
                        and built for success.
                    </p>
                    <div>
                        <br />
                        <br />
                        <Link
                            to="/about"
                            className="about-btn"
                        >
                            Explore Nexora →
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
export default AboutUs;