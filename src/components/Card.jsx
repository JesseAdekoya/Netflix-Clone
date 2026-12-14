import "./css/Card.css";
import { FaCheckCircle } from "react-icons/fa";

const card = (props) => {
  return (
    <section className="card">
      <article className="card_wrapper" style={props.styyle}>
        <div className="img_box">
          {props.bgimg ? (
            <div
              className="img_wrapper"
              style={{ backgroundImage: `url(${props.bgimg})` }}
            ></div>
          ) : (
            <div className="img_wrapper">
              <video src={props.bgvid} autoPlay muted loop playsInline></video>
            </div>
          )}
        </div>
        <div className="body right_textBody">
          <article className="up_text">
            <div className="text">
              <h1>{props.header1}</h1>
              <span>{props.descrption}</span>
            </div>
            <div className="list">
              <article className="list1">
                {props.list1 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list1}</span>
                  </p>
                )}
                {props.list2 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list2}</span>
                  </p>
                )}
                {props.list3 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list3}</span>
                  </p>
                )}
                {props.list4 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list4}</span>
                  </p>
                )}
                {props.list5 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list5}</span>
                  </p>
                )}
              </article>
              <article className="list2">
                {props.list6 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list6}</span>
                  </p>
                )}
                {props.list7 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list7}</span>
                  </p>
                )}
                {props.list8 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list8}</span>
                  </p>
                )}
                {props.list9 && (
                  <p className="list_item">
                    <FaCheckCircle className="check_icon" />
                    <span>{props.list9}</span>
                  </p>
                )}
              </article>
            </div>
          </article>
          <article className="down_text">
            <h3>{props.downtext}</h3>

            <span>{props.down_dec}</span>

            <div className="findout">
              <p>{props.findout}</p>
            </div>
          </article>
        </div>
      </article>
    </section>
  );
};

export default card;
