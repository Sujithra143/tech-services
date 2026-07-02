import { Search, MapPin } from "lucide-react";
import logo from "../assets/images/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const services = [
        {
            title: "Website Development",
            desc: "Modern responsive websites and web platforms",
            link: "/services/web-development"
        },
        {
            title: "AI Solutions",
            desc: "Automation and intelligent AI powered solutions",
            link: "/services/ai"
        },
        {
            title: "Mobile Applications",
            desc: "Android and iOS application development",
            link: "/services/mobile"
        },
        {
            title: "Cloud Services",
            desc: "Secure and scalable cloud infrastructure",
            link: "/services/cloud"
        }
    ];
    useEffect(() => {
        setOpenMenu(false);
    }, [location.pathname]);
    return (
        <>
            <nav className="navbar">

                <Link
                    to="/"
                    className="logo-box"
                    onClick={() => setOpenMenu(false)}
                >
                    <img
                        src={logo}
                        alt="Nexora Logo"
                        className="logo"
                    />
                </Link>
                <div
                    className="hamburger"
                    onClick={() => setOpenMenu(!openMenu)}
                >
                    ☰
                </div>
                <ul className={`nav-menu ${openMenu ? "open" : ""}`}>
                    <li>
                        <Link
                            to="/"
                            onClick={() => setOpenMenu(false)}
                        >
                            Home
                        </Link>
                    </li>
                    <li
                        className={openMenu ? "active" : ""}
                        onClick={() => {
                            setOpenMenu(!openMenu);
                            if (location.pathname !== "/") {
                                navigate("/services");
                            }
                        }}
                    >
                        Services
                    </li>
                    <li>
                        <Link
                            to="/about"
                            onClick={() => setOpenMenu(false)}
                        >
                            About
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="/contact"
                            onClick={() => setOpenMenu(false)}
                        >
                            Contact
                        </Link>
                    </li>
                </ul>

                <div className="nav-right">
                    <div className="location">
                        <MapPin size={18} />
                        India
                    </div>
                    <div className="search">
                        <Search size={20} />
                        Search
                    </div>
                </div>
            </nav>

            {
                openMenu &&
                <div className="mega-menu">
                    <h2>
                        Services
                    </h2>
                    <div className="service-grid">
                        {
                            services.map((item) => (
                                <Link
                                    to={item.link}
                                    className="service-item"
                                    key={item.title}
                                    onClick={() => setOpenMenu(false)}
                                >
                                    <h3>
                                        {item.title}
                                    </h3>
                                    <p>
                                        {item.desc}
                                    </p>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            }
        </>
    )
}
export default Navbar;