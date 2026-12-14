import "./css/Partners.css";
import Partner_card from "./Partner_card";
import ycLogo from "../assets/yc.svg";

const Partners = () => {
  return (
    <section className="partners_main">
      <article className="partners_wrapper">
        <article className="cont_holder">
          <div className="text_hld">
            <h2>Backed by strong global partners</h2>
            <p>
              Paystack is backed by notable investors as well as some of the
              best payments companies on the planet.
            </p>
          </div>
          <article className="card_hldr">
            <Partner_card
              isPartner={true}
              logo="https://assets.paystack.com/assets/img/logos/merchants/_300x124_crop_center-center_60_line/Stripe.png"
              quote="Paystack is highly technical and fanatically customer oriented. We're excited to back such people in one of the world's fastest-growing regions."
              avatar="https://assets.paystack.com/%20assets/img/testimonial-authors/_400x400_crop_center-center_82_line/patrick-collison-headshot.jpg"
              name="Patrick Collison"
              role="CEO, Stripe"
            />
            <Partner_card
              isPartner={true}
              logo="https://assets.paystack.com/assets/img/logos/merchants/_1536x491_crop_center-center_60_line/Visa-_-Color.png"
              quote="Our investment in Paystack aligns with the kind of investments we look for - those that will help extend our reach into the global commerce ecosystem."
              avatar="https://assets.paystack.com/%20assets/img/testimonial-authors/_200x200_crop_center-center_line/otto-williams.jpeg"
              name="Otto Williams"
              role="Head of Strategic Partnerships, Fintech & Ventures CEMEA, Visa"
            />
            <Partner_card
              isPartner={true}
              logo={ycLogo}
              quote="As YC's first Nigerian startup Paystack leads the charge of great companies coming out of Africa, powering modern payments for an entire continent."
              avatar="https://assets.paystack.com/%20assets/img/testimonial-authors/_400x400_crop_center-center_82_line/michael-siebel-headshot.jpeg"
              name="Michael Seibel"
              role="CEO, Partner, Y Combinator"
            />
          </article>
        </article>
      </article>
    </section>
  );
};

export default Partners;
