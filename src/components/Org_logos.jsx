import "./css/Org_logos.css";

const Org_logos = (props) => {
  return (
    <div className="logo_imgs">
      <div className="logo_c">
        <img src={props.img1} alt="" />
      </div>
      <div className="logo_c">
        <img src={props.img2} alt="" />
      </div>
      <div className="logo_c">
        <img src={props.img3} alt="" />
      </div>
      <div className="logo_c">
        <img src={props.img4} alt="" />
      </div>
      <div className="logo_c">
        <img src={props.img5} alt="" />
      </div>
      <div className="logo_c">
        <img src={props.img6} alt="" />
      </div>
    </div>
  );
};

export default Org_logos;
