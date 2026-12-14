import "./css/Trusted.css";
import Carde from "../components/Trust_card";
const Trusted = () => {
  return (
    <section className="trst_main">
      <article className="trst_wrapper">
        <article className="cont_holder">
          <div className="text_hld">
            <h2>Trusted by 200,000+ businesses</h2>
            <p>
              Thousands of organizations of all sizes trust Paystack to grow
              their business.
            </p>
          </div>
          <div className="card_hldr">
            <Carde Image="https://assets.paystack.com/assets/img/content/For-International-Businesses_180823_165939.svg" />
            <Carde Image="https://assets.paystack.com/assets/img/content/For-Entrepreneurs_180823_165709.svg" />
            <Carde Image="https://assets.paystack.com/assets/img/content/For-Large-Corporations_180823_165502.svg" />
          </div>
        </article>
      </article>
    </section>
  );
};

export default Trusted;
