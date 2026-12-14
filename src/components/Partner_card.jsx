import "./css/partner_card.css";

const Partner_card = (props) => {
  return (
    <article className="partner_card">
      {props.isPartner ? (
        <div className="partner_content">
          <div className="partner_logo">
            <img src={props.logo} alt="partner logo" />
          </div>
          <div className="partner_quote">
            <p>{props.quote}</p>
          </div>
          <div className="partner_author">
            <div className="author_img">
              <img src={props.avatar} alt={props.name} />
            </div>
            <div className="author_text">
              <h4>{props.name}</h4>
              <span>{props.role}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="no_partner">
          <p>No partner available</p>
        </div>
      )}
    </article>
  );
};

export default Partner_card;
