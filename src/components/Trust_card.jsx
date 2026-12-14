import "./css/trust_card.css";
const trust_card = (props) => {
  return (
    <article className="trst_card">
      <div className="img">
        <img src={props.Image} alt="International" />
      </div>
      <div className="text_hlder">
        <h4>Paystack for Global Brands</h4>
        <p>We help global brands accept payments from across Africa</p>
        <div className="learn">
          <span>Learn more</span>
        </div>
      </div>
    </article>
  );
};

export default trust_card;
