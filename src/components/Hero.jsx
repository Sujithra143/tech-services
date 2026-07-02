import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Hero() {
    const heading =
        "BUILDING DIGITAL SOLUTIONS FOR THE FUTURE".split(" ");
    return (
        <section className="hero">

            <video
                className="hero-video"
                src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260514_135830_bb6491d1-9b66-4aec-9722-13b4dfe3fb46.mp4"
                autoPlay
                muted
                loop
                playsInline
            />
            <div className="hero-overlay"></div>

            <div className="hero-content">
                <motion.h1
                    className="hero-title"
                    initial={{
                        opacity: 0,
                        y: 40
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.8
                    }}
                >
                    {
                        heading.map((word, index) => (
                            <span key={index}>
                                {word}{" "}
                            </span>
                        ))
                    }
                </motion.h1>
                <motion.p
                    className="hero-description"
                    initial={{
                        opacity: 0,
                        y: 20
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        delay: 0.4,
                        duration: 0.8
                    }}
                >
                    We create powerful websites, intelligent AI solutions,
                    mobile applications and scalable cloud platforms
                    that help businesses grow digitally.
                </motion.p>


                <motion.button
                    className="hero-btn"
                    onClick={() => {
                        document.getElementById("about").scrollIntoView({
                            behavior: "smooth",
                        });
                    }}
                >
                    Discover More
                    <ArrowRight size={20} />
                </motion.button>
            </div>
        </section>
    )
}
export default Hero;