import { useState } from "react";
import heroImg from "../assets/hero-img.jpg";
import circleImg from "../assets/circle.svg";

export default function Hero() {
  const [enrolled, setEnrolled] = useState(false);

  return (


    <section
      className="custom-hero-sec"
      style={{ backgroundImage: `url(${heroImg})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <div className="txt">
              <h1>
               Stay Compliant. Stay Ahead.
              </h1>
              <p>
                End-to-end consultation services designed to save you time, <br />reduce risk and keep your business on track.
              </p>

              <div className="hero-btn">
                <a className="btn" href="#">
                  GET SERVICE
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <figure className="hero-circle">
              <img src={circleImg} alt="hero-pic" />
            </figure>
          </div>
        </div>
      </div>
    </section>


  );
}