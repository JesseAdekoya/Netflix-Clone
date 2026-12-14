import "./css/Hero.css";
import Button from "./Button";
import dominosLogo from "../assets/Dominos-Plain.svg";
import mtnLogo from "../assets/mtn-group-grayscale.svg";
import boltLogo from "../assets/Bolt-Stack-Blue_200304_153027.svg";
import axaLogo from "../assets/Axa-mansard-_-Plain.svg";
import { FaPlay, FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="main_Hero">
      <article className="Hero_Wrapper">
        <div className="Hero_container">
          <div className="Hero_content">
            <h1>Modern online and offline payments for Africa</h1>
            <span>
              Paystack helps businesses in Africa get paid by anyone, anywhere
              in the world
            </span>

            <div className="Button">
              <Button className="Btn1" text="Create a free account" />
              <button className="Btn dark">
                or contact sales <FaArrowRight className="hero_btn_arrow" />
              </button>
            </div>
          </div>
        </div>
        <section className="Hero_low_container">
          <article className="Hero_low_wrapper">
            <div className="left_text">
              <span>Trusted by over 200,000 businesses</span>
              <div className="Logos">
                <img src={dominosLogo} alt="Dominos" />
                <img src={mtnLogo} alt="MTN" />
                <img src={boltLogo} alt="Bolt" />
                <img src={axaLogo} alt="AXA Mansard" />
              </div>
            </div>
            <article className="right_text">
              <div className="play_badge">
                <FaPlay className="play_icon" />
              </div>
              <span>
                Watch MTN Chief Transformation Officer, Olubayo Adekanmbi,
                discuss working with Paystack
              </span>
            </article>
          </article>
        </section>
      </article>
    </section>
  );
};

export default Hero;
