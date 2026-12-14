import "./css/Body.css";
import Card from "./Card";
import Trust from "./Trusted";
import Organiztion from "./Organiztion";
import Partners from "./Partners";
import Cta from "./Cta";
const Body = () => {
  return (
    <section className="Body">
      <article className="Body_wrapper">
        <div className="Txt-content">
          <h2>Simple, easy payments</h2>
          <span>Building a business is hard. Getting paid shouldn't be.</span>
        </div>
      </article>
      <Card
        header1="Delight customers with a seamless payments experience"
        descrption="Give your customers the gift of modern, frictionless, painless payments. Integrate Paystack once and let your customers pay you however they want."
        list1="Card"
        list2="Bank Account"
        list3="Bank Transfer"
        list4="USSD"
        list5="POS"
        list6="Apple Pay"
        list7="Google Pay"
        list8="Vist QR"
        list9="Mobile Money"
        downtext="Enjoy phenomenal transaction success rates"
        down_dec="We automatically route payments through the most optimal channels, ensuring the highest transaction success rates in the market."
        findout="Find out how we achieve high success rate"
        bgimg="https://assets.paystack.com/assets/img/content/Collect-Payments-for-Multiple-Channels-1.1.gif"
      />
      <Card
        styyle={{ flexDirection: "row-reverse" }}
        header1="Build custom payments experiences with well-documented APIs"
        descrption="Developers love our thorough, well-documented APIs that let you build everything from simple weekend projects to complex financial products serving hundreds of millions of customers. If you can imagine it, you can build it with Paystack."
        list1="Collect one-time and recurring payments from your app or website"
        list2="Make instant transfers"
        list3="Retrieve all your transaction and customer data"
        list4="Verify the identity of customers"
        findout="Paystack API Documentation"
        bgimg="https://assets.paystack.com/assets/img/content/Robust-Suite-of-APIs-Opt.png"
      />
      <Card
        header1="Protect yourself and your customers with advanced fraud detection"
        descrption="Paystack's combination of automated and manual fraud systems protect you from fraudulent transactions and associated chargeback claims."
        downtext="Detailed reporting for accounting, reconciliation, and audits"
        down_dec="Understand your customers’ purchase patterns and do easy reconciliations with a robust data Dashboard and easy exports."
        bgvid="https://assets.paystack.com/assets/video/content/Advanced-Fraud-Protection.mp4"
      />
      <Trust />
      <Organiztion />
      <Partners />
      <Cta />
    </section>
  );
};

export default Body;
