import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
function Breadcrumb({ page }) {
    return (
        <div className="breadcrumb">
            <Link to="/">
                Home
            </Link>
            <ChevronRight size={18} />
            <Link to="/services">
                Services
            </Link>
            <ChevronRight size={18} />
            <span>
                {page}
            </span>
        </div>
    )
}
export default Breadcrumb;