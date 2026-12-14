import "./css/Cta.css";
import Button from "./Button";

const Cta = () => {
  return (
    <section className="cta_main">
      <div className="cta_wrapper">
        <div className="cta_text">
          <span>Try Paystack Now</span>
          <h2>Start accepting payments in just 30 minutes</h2>
        </div>
        <div className="cta_button">
          <Button className="Btn_cta" text="Create a free account" />
        </div>
      </div>
    </section>
  );
};

export default Cta;
