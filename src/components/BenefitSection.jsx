import { library } from "@fortawesome/fontawesome-svg-core";
import { faMobileScreenButton } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faArrowUpRightFromSquare,
  faRuler,
  faMobileScreen,
  faCode,
  faGlobe,
  faLayerGroup,
  faAtom,
  faPenNib,
  faWandMagicSparkles,
} from "@fortawesome/free-solid-svg-icons";

library.add(
  faPhone,
  faArrowUpRightFromSquare,
  faRuler,
  faMobileScreen,
  faCode,
  faGlobe,
  faLayerGroup,
  faAtom,
  faPenNib,
  faWandMagicSparkles
);



const defaultBenefits = [
  {
    id: 1,
    icon: ["fas", "ruler"],
    title: "UI / Visual Design",
    description:
      "Crafting clean, modern interfaces with clear visual hierarchy, balanced spacing, and consistent typography.",
    link: "#",
  },
  {
    id: 2,
    icon: faMobileScreenButton,
    title: "Responsive Web Design",
    description:
      "Building fluid layouts that adapt smoothly across desktop, tablet, and mobile screens without layout shifts.",
    link: "#",
  },
  {
    id: 3,
    icon: ["fas", "code"],
    title: "Figma to Code (Sass / CSS)",
    description:
      "Turning Figma designs into clean, pixel-accurate, and maintainable front-end styles ready for modern apps.",
    link: "#",
  },
  {
    id: 4,
    icon: ["fas", "globe"],
    title: "WordPress Builders",
    description:
      "Building and customizing responsive WordPress sites using visual page builders with clean layout structure.",
    link: "#",
  },
  {
    id: 5,
    icon: ["fas", "layer-group"],
    title: "Wix, Squarespace & Webflow",
    description:
      "Designing and launching tailored sites on Wix, Squarespace, and Webflow with smooth responsiveness and polish.",
    link: "#",
  },
  {
    id: 6,
    icon: ["fas", "atom"],
    title: "React Beginner UI",
    description:
      "Structuring reusable React components, clean props, and interactive UI states for modern front-end apps.",
    link: "#",
  },
  {
    id: 7,
    icon: ["fas", "pen-nib"],
    title: "Adobe Photoshop & Illustrator",
    description:
      "Creating and exporting crisp graphics, banners, icons, and visual assets tailored for web interfaces.",
    link: "#",
  },
  {
    id: 8,
    icon: ["fas", "wand-magic-sparkles"],
    title: "AI Tools & MCP (Claude & Gemini)",
    description:
      "Accelerating design and front-end workflows using AI assistants and MCP integrations with Claude and Gemini.",
    link: "#",
  },
];

export default function BenefitSection({
  heading = "How You Benefit From My Design Services",
  subtext = "Every product, brand, and user journey has unique goals and visual challenges. Even when products look similar on the surface, the right interface makes all the difference. I tailor every layout, component, and responsive detail to fit your brand and engage your users.",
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
                  <FontAwesomeIcon icon={item.icon} />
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