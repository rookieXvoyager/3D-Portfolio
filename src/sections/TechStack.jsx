import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import { skillGroups } from "../constants";

const TechStack = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".tech-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".tech-grid", start: "top 80%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10">
        <TitleHeader title="Technical Skills" sub="What I build with" />
        <div className="tech-grid">
          {skillGroups.map(({ name, skills }) => (
            <div key={name} className="tech-card card-border group">
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <h3 className="text-xl font-semibold">{name}</h3>
                <ul className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill} className="tag">{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
