import { Mail, Phone, MapPin } from "lucide-react";
function Contact() {
    return (
        <section className="contact-section">
            <div className="contact-container">

                <div className="contact-header">
                    <h1>
                        Contact Nexora
                    </h1>
                    <p>
                        Have a project idea? Let's build something innovative together.
                        Our team is ready to help you with Website Development,
                        AI Solutions, Mobile Applications and Cloud Services.
                    </p>
                </div>
                <div className="contact-content">

                    <div className="contact-info">
                        <h2>
                            Get In Touch
                        </h2>
                        <div className="contact-item">
                            <Mail size={25} />
                            <span>
                                nexora123@nexora.com
                            </span>
                        </div>
                        <div className="contact-item">
                            <Phone size={25} />
                            <span>
                                +91 8086115458
                            </span>
                        </div>
                        <div className="contact-item">
                            <MapPin size={25} />
                            <span>
                                Kerala, India
                            </span>
                        </div>
                    </div>

                    <div className="contact-form">
                        <input
                            type="text"
                            placeholder="Your Name"
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                        />
                        <input
                            type="text"
                            placeholder="Subject"
                        />
                        <textarea
                            placeholder="Your Message"
                            rows="5"
                        />
                        <button>
                            Send Message
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Contact;