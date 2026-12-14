import "./css/footer_cont.css";

const Footer_cont = (props) => {
  return (
    <div
      className="footer_container"
      style={{
        height: props.height || "auto",
        maxHeight: props.maxHeight,
      }}
    >
      {props.children}
    </div>
  );
};

export default Footer_cont;
