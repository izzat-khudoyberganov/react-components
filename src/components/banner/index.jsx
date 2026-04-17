import Button from "../button";
import banner_img from "../../assets/hero-img.png";
import "./banner.css";

function Banner() {
  return (
    <section className="banner">
      <div className="container">
        <p className="banner__toptitle">trends</p>
        <h1 className="banner_title">Less is More</h1>
        <p className="banner__text">
          There are many reasons to get down and start to get depressed about
          your situation.{" "}
        </p>

        <div className="banner__content">
          <Button text={"learn more"} type={"violet"} />
          <Button text={"demo"} type={"light"} />
        </div>

        <div className="banner__img">
          <img src={banner_img} alt="" />
        </div>
      </div>
    </section>
  );
}

export default Banner;
