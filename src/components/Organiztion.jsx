import "./css/Organiztion.css";
import Org_logos from "../components/Org_logos";

const Organiztion = () => {
  return (
    <section className="organiztion_main">
      <article className="org_wrapper">
        <div className="org_text">
          <h2>Powering growth for amazing businesses</h2>
          <p>
            Paystack is a growth engine for a new generation of innovative,
            forward-looking organizations operating in Africa.
          </p>
        </div>
        <div className="org_logos">
          <Org_logos
            img1="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Air-Peace-Stack-Blue_200305_154114.svg"
            img2="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/FilmHouse-Stack-Blue_200304_153641.svg"
            img3="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Piggyvest-Stack-Blue_200304_153734.svg"
            img4="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Ibom-Air-Stack-Blue_200304_154259.svg"
            img5="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/kuda-Stack-Blue_200304_154345.svg"
            img6="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Ariiya-Stack-Blue_200304_155307.svg"
          />
          <Org_logos
            img1="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Dominos-Plain.svg"
            img2="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/mtn-group-grayscale.svg"
            img3="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Lagos-Internal-Revenue-Service.svg"
            img4="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Bolt-Stack-Blue_200304_153027.svg"
            img5="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Betway-Plain.svg"
            img6="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/carbon-dark.svg"
          />
          <Org_logos
            img1="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Axa-mansard-_-Plain.svg"
            img2="https://assets.paystack.com/assets/img/logos/merchants/Abia-State-University.svg"
            img3="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/GIGM-Plain_180827_172142.svg"
            img4="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/IrokoTV-Plain.svg"
            img5="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Smile-Plain_180827_172218.svg"
            img6="https://assets.paystack.com/assets/img/logos/merchants/_300xAUTO_crop_center-center_none/Cowrywise-dark.svg"
          />
        </div>
      </article>
    </section>
  );
};

export default Organiztion;
