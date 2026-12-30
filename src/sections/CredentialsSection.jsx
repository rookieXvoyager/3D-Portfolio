import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import { credentialGroups } from "../constants";

const CredentialsSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".credential-card", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.15,
        scrollTrigger: { trigger: ".credential-grid", start: "top 80%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="credentials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10">
        <TitleHeader title="Education, Certifications & Achievements" sub="My credentials" />
        <div className="credential-grid grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16">
          {credentialGroups.map(({ name, items }) => (
            <div key={name} className="credential-card card-border rounded-xl p-6 md:p-8">
              <h3 className="text-xl font-semibold">{name}</h3>
              <ul className="mt-6 space-y-6">
                {items.map(({ title, detail, date, url }) => (
                  <li key={title} className="border-l-2 border-blue-100 pl-4">
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium underline decoration-blue-50 underline-offset-4 hover:decoration-white"
                      >
                        {title} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <p className="font-medium">{title}</p>
                    )}
                    <p className="mt-1 text-white-50">{detail}</p>
                    {date && <p className="mt-1 text-sm text-blue-50">{date}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CredentialsSection;
