import { MdKeyboardArrowDown } from "react-icons/md";
import "./css/Header.css";
import Button from "./Button";
import paystackLogo from "../assets/paystack.png";
import nigFlag from "../assets/nig.png";
import { RxHamburgerMenu } from "react-icons/rx";
const Header = () => {
  return (
    <header className="main_header">
      <div className="header_left">
        <div className="logo">
          <img src={paystackLogo} alt="Paystack logo" className="Logo_img" />
          <span>Paystack</span>
        </div>
        <nav className="nav">
          <ul className="nav_list">
            <li className="nav text">
              Why Paystack <MdKeyboardArrowDown />
            </li>
            <li className="nav text">Customers</li>
            <li className="nav text">Pricing</li>
            <li className="nav text">
              Learn <MdKeyboardArrowDown />
            </li>
          </ul>
        </nav>
      </div>
      <div className="header_right">
        <nav className="nav">
          <ul className="nav_list">
            <li className="nav text">
              Developers <MdKeyboardArrowDown />
            </li>
            <li className="nav text">
              Support <MdKeyboardArrowDown />
            </li>
          </ul>
        </nav>

        <div className="nav text actions_group">
          <span className="login">Login</span>
          <Button className="button" text="Create free account" />
          <img src={nigFlag} alt="Nigeria" className="flag" />
        </div>
      </div>

      <div className="Hamburger">
        <RxHamburgerMenu size={25} />
      </div>
    </header>
  );
};

export default Header;
