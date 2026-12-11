import CustomHeroInnerSec from "../components/hero-inner-sec";
import BenefitSection from "../components/BenefitSection";
import icn1 from "../assets/icn-1.svg";
import icn2 from "../assets/icn-2.svg";
import icn3 from "../assets/icn-3.svg";


const aboutBenefits = [
  {
    id: 1,
    icon: icn1,
    title: "Experienced Consultants",
    description:
      "Work directly with specialists who bring practical industry knowledge.",
    link: "/contact",
  },
  {
    id: 2,
    icon: icn2,
    title: "Tailored Strategy",
    description:
      "Every solution is adapted to your goals, team size, and compliance needs.",
    link: "/services",
  },
  {
    id: 3,
    icon: icn3,
    title: "Measurable Results",
    description:
      "Clear milestones and ongoing support to keep your progress on track.",
    link: "/contact",
  },
];


export default function About() {
  return (
    <>
      <CustomHeroInnerSec
        title="About"
        description=""
        btnText=""
        btnLink=""
      />

      <BenefitSection
        heading="Why Choose Our Team"
        subtext="We combine structured processes with practical guidance so your organization can grow with confidence."
        items={aboutBenefits}
        linkText="Explore More"
      />


      {/* About page baaki sections */}
    </>
  );
}