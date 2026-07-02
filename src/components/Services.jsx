import {
  Code2,
  BrainCircuit,
  Smartphone,
  Cloud
} from "lucide-react";
import webImg from "../assets/images/webs.jpg";
import aiImg from "../assets/images/aioriginal.png";
import mobileImg from "../assets/images/mobiles.webp";
import cloudImg from "../assets/images/cloudservice.avif";
function Services() {
  const data = [
    {
      icon: Code2,
      title: "Website Development",
      image: webImg,
      description:
        "Building responsive, fast and modern websites that help businesses grow online."
    },
    {
      icon: BrainCircuit,
      title: "AI Solutions",
      image: aiImg,
      description:
        "Creating intelligent AI-powered solutions to automate processes and improve productivity."
    },
    {
      icon: Smartphone,
      title: "Mobile Applications",
      image: mobileImg,
      description:
        "Developing powerful Android and iOS applications with smooth user experience."
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      image: cloudImg,
      description:
        "Providing secure, scalable and reliable cloud solutions for modern businesses."
    }
  ]
  return (
    <section className="services-section">
      <div className="services-header">
        <span>
          OUR SERVICES
        </span>
        <h2>
          Digital Solutions We Provide
        </h2>
        <p>
          We help businesses transform ideas into powerful digital products using latest technologies.
        </p>
      </div>
      <div className="service-container">
        {
          data.map((item, index) => {
            const Icon = item.icon;
            return (

              <div className="service-card" key={index}>

                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    display: "block",

                  }}
                ></img>

                <div className="service-icon">
                  <Icon size={35} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>
            )
          })
        }
      </div>
    </section>
  )
}
export default Services;