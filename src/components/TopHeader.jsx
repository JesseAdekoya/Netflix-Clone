import { FaArrowRight } from "react-icons/fa";
import "./css/TopHeader.css";

const TopHeader = () => {
  return (
    <div className="Header_body">
      <div className="Header_wrapper">
        <span>
          🚀 Register your business and get a corporate bank account — fast
          <FaArrowRight className="arrow-icon" />
        </span>
      </div>
    </div>
  );
};

export default TopHeader;
