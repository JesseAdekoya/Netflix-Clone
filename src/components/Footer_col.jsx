import "./css/footer_col.css";

const Footer_col = (props) => {
  return (
    <div className="footer_col">
      <h4>{props.heading}</h4>
      <div className="col_links">
        {props.link1 && <p>{props.link1}</p>}
        {props.link2 && <p>{props.link2}</p>}
        {props.link3 && <p>{props.link3}</p>}
        {props.link4 && <p>{props.link4}</p>}
        {props.link5 && <p>{props.link5}</p>}
        {props.link6 && <p>{props.link6}</p>}
        {props.link7 && <p>{props.link7}</p>}
        {props.link8 && <p>{props.link8}</p>}
        {props.link9 && <p>{props.link9}</p>}
        {props.link10 && <p>{props.link10}</p>}
      </div>
    </div>
  );
};

export default Footer_col;
