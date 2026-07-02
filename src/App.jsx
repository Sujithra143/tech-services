import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import WebsiteDevelopment from "./pages/WebsiteDevelopment";
import AISolutions from "./pages/AISolutions";
import MobileApplications from "./pages/MobileApplications";
import CloudServices from "./pages/CloudServices";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AboutUs from "./pages/AboutUs";
import Services from "./components/Services";
import "./styles/breadcrumb.css";
import "./styles/global.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/services.css";
import "./styles/about.css";
import "./styles/contact.css";
import "./styles/footer.css";
import "./styles/service-pages.css";

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/services" element={<Services />} />
                <Route
                    path="/services/web-development"
                    element={<WebsiteDevelopment />}
                />
                <Route
                    path="/services/ai"
                    element={<AISolutions />}
                />
                <Route
                    path="/services/mobile"
                    element={<MobileApplications />}
                />
                <Route
                    path="/services/cloud"
                    element={<CloudServices />}
                />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}
export default App;