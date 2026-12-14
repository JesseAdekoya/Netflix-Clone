import "./css/Footer.css";
import Footer_cont from "./Footer_cont";
import Footer_col from "./Footer_col";
import Location_col from "./Location_col";
import stripeLogo from "../assets/stripe.svg";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

const Footer = (props) => {
  return (
    <footer className="footer_main">
      <div className="footer_wrapper">
        <Footer_cont height={props.height || "auto"}>
          <div className="col_wrapper">
            <Footer_col
              heading="Why Paystack"
              link1="Why Choose Paystack"
              link2="Success Rates"
              link3="For Entrepreneurs"
              link4="For Corporates"
              link5="For International Companies"
              link6="For Startups"
              link7="For Fintechs"
              link8="For Agencies"
              link9="For Schools"
              link10="For Betting"
            />
          </div>

          <div className="col_wrapper col_stacked">
            <Footer_col
              heading="Pricing"
              link1="Nigeria"
              link2="Ghana"
              link3="South Africa"
              link4="Kenya"
              link5="Côte d'Ivoire"
            />
            <Footer_col heading="Customers" link1="Testimonials" />
            <Footer_col
              heading="Learn"
              link1="Blog"
              link2="Guides"
              link3="Video Tutorials"
              link4="Decode Fintech"
              link5="Commerce"
              link6="Terminal"
            />
          </div>

          <div className="col_wrapper col_stacked">
            <Footer_col
              heading="Developers"
              link1="Overview"
              link2="Documentation"
              link3="Integrations"
              link4="Status Page"
            />
            <Footer_col
              heading="Community"
              link1="Service Partner Directory"
              link2="Nigeria Logos"
            />
            <Footer_col
              heading="Support"
              link1="Help Desk"
              link2="Contact Us"
              link3="Why Was I Debited?"
              link4="Register Your Business"
            />
          </div>

          <div className="col_wrapper">
            <Footer_col
              heading="About"
              link1="Company"
              link2="Changelog"
              link3="Subscribe"
              link4="Compliance"
              link5="Careers"
              link6="Media Kit"
              link7="Privacy & Terms"
              link8="Cookies Settings"
            />
          </div>
        </Footer_cont>

        <div className="footer_lower">
          <div className="contact_section">
            <h4>Contact</h4>
            <a href="mailto:hello@paystack.com" className="contact_email">
              hello@paystack.com
            </a>
            <div className="footer_socials">
              <FaTwitter className="social_icon" />
              <FaFacebook className="social_icon" />
              <FaInstagram className="social_icon" />
              <FaLinkedin className="social_icon" />
              <FaYoutube className="social_icon" />
            </div>
            <div className="stripe_info">
              <span>Paystack is a Stripe company</span>
              <img src={stripeLogo} alt="Stripe" />
            </div>
          </div>

          <div className="locations_grid">
            <Location_col
              city="Lagos"
              line1="126 Joel Ogunnaike Street,"
              line2="Ikeja GRA, Ikeja,"
              line3="Lagos, Nigeria"
              phone="+234 201 631 6160"
            />
            <Location_col
              city="San Francisco"
              line1="354 Oyster Point Blvd.,"
              line2="South San Francisco,"
              line3="CA 94080"
              line4="United States"
            />
            <Location_col
              city="Cape Town"
              line1="Unit 6, 22Fifty Building 1,"
              line2="22 Jamieson Street,"
              line3="Cape Town 8000"
              line4="South Africa"
            />
            <Location_col
              city="Accra"
              line1="VIVO Place,"
              line2="A2 Cantonments City Street,"
              line3="Cantonments,"
              line4="Accra, Ghana"
            />
            <Location_col
              city="Dubai"
              line1="Office 338,"
              line2="Building 16,"
              line3="Dubai Internet City, Dubai,"
              line4="United Arab Emirates"
            />
            <Location_col
              city="Nairobi"
              line1="The Pavilion (1st Floor)"
              line2="Lower Kabete Road, Westlands"
              line3="Nairobi, Kenya"
            />
            <Location_col
              city="Abidjan"
              line1="AfricaWorks,"
              line2="Rue Du 7 Décembre,"
              line3="Zone 4/C,"
              line4="Abidjan, Côte d'Ivoire"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
