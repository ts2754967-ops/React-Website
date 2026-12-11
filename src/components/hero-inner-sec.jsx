import heroImg from "../assets/hero-img.jpg";


export default function CustomHeroInnerSec({
  title,
  description,
  btnText = "GET SERVICE",
  btnLink = "/services",
  bgImg = heroImg,
}) {
  return (
    <section
      className="custom-hero-sec custom-hero-inner-sec"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="txt">
              <h1>{title}</h1>
              {description && <p>{description}</p>}

              {btnText && (
                <div className="hero-btn">
                  <a className="btn" href={btnLink}>
                    {btnText}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}