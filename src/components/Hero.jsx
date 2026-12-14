import { useState } from "react";
import heroImg from "../assets/hero-img.jpg";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";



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
              <cite>Front-End Designer</cite>
              <h1>
                Design Crisp. <span>Build Fast.</span>
              </h1>
              <p>
                Pixel-accurate interfaces and responsive front-end layouts crafted to elevate your brand, engage users, and ship smoothly.
              </p>

              <div className="hero-btn">
                {/* <a className="btn btn-outline" href="tel:+917889057918">
                  Call Now
                </a> */}

                <a className="btn-action" href="tel:+917889057918">
                  <span className="btn-label">Call Now</span>
                  <span className="btn-circle">
                    <FontAwesomeIcon icon={["fas", "phone"]} />
                  </span>
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section >


  );
}