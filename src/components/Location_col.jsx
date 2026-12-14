import "./css/location_col.css";

const Location_col = (props) => {
  return (
    <div className="location_col">
      {props.city && <h4>{props.city}</h4>}
      <div className="location_address">
        {props.line1 && <p>{props.line1}</p>}
        {props.line2 && <p>{props.line2}</p>}
        {props.line3 && <p>{props.line3}</p>}
        {props.line4 && <p>{props.line4}</p>}
        {props.phone && <a href={`tel:${props.phone}`}>{props.phone}</a>}
      </div>
    </div>
  );
};

export default Location_col;
