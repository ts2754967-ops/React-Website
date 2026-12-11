import icn1 from "../assets/icn-2.svg";
import icn2 from "../assets/icn-2.svg";
import icn3 from "../assets/icn-3.svg";
import icn4 from "../assets/icn-4.svg";
import icn5 from "../assets/icn-.png";
import icn6 from "../assets/icn-6.svg";
import icn7 from "../assets/icn-7.svg";

const defaultBenefits = [
  {
    id: 1,
    icon: icn1,
    title: "Compliance Implementation",
    description:
      "In an ever-evolving regulatory landscape, navigating the complexities",
    link: "#",
  },
  {
    id: 2,
    icon: icn2,
    title: "Gap Analysis",
    description:
      "Navigating the path to organizational excellence requires a keen understanding",
    link: "#",
  },
  {
    id: 3,
    icon: icn3,
    title: "Performance Evaluation",
    description:
      "In the pursuit of organizational success, understanding and optimizing",
    link: "#",
  },
  {
    id: 4,
    icon: icn4,
    title: "Recruitment Services",
    description:
      "At Axipro, we pride ourselves on delivering tailored and comprehensive",
    link: "#",
  },
  {
    id: 5,
    icon: icn5,
    title: "Vulnerability Assessment & Penetration Testing",
    description:
      "In the digital age, safeguarding your organization's assets from cyber threats",
    link: "#",
  },
  {
    id: 6,
    icon: icn6,
    title: "Certification",
    description:
      "At Axipro, we offer a comprehensive range of certification services",
    link: "#",
  },
  {
    id: 7,
    icon: icn7,
    title: "Internal Audit",
    description:
      "In the dynamic landscape of modern business, maintaining rigorous internal",
    link: "#",
  },
  {
    id: 8,
    icon: icn3,
    title: "Internal Audit",
    description:
      "In the dynamic landscape of modern business, maintaining rigorous internal",
    link: "#",
  },
];

export default function BenefitSection({
  heading = "How You Benefit From Our Services",
  subtext = "Your business goals and needs — and the risks you’re facing — are unique. Your situation is different from competitors even though you provide similar products or services. Axipro truly understands this. So, when we’re strategizing for you, we are putting ourselves in your shoes- and providing you with tailored and customized solutions- for your specific needs.",
  items = defaultBenefits,
  linkText = "Read More",
}) {
  return (
    <section className="sec-p benefit">
      <div className="container">
        <div className="heading">
          <h3>{heading}</h3>
          <p>{subtext}</p>
        </div>

        <div className="grid d-flex">
          {items.map((item) => (
            <div className="inner-grid" key={item.id}>
              <div className="inner">
                <figure>
                  <img src={item.icon} alt="icn" />
                </figure>

                <h5>{item.title}</h5>
                <p>{item.description}</p>
              </div>
              <a className="txt-link" href={item.link || "#"}>
                {item.linkText || linkText}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}