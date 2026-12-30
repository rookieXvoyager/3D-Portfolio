import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsap";
import TitleHeader from "../components/TitleHeader";
import { credentialGroups, education } from "../constants";

const EducationSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(
        {
          isWide: "(min-width: 1024px)",
          isNarrow: "(max-width: 1023px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        ({ conditions: { isWide, reduceMotion } }) => {
          // without the animation the line is simply shown complete
          if (reduceMotion) return;

          // the glowing line drops down the track as the page scrolls
          gsap
            .timeline({
              defaults: { ease: "none", duration: 1 },
              scrollTrigger: {
                trigger: ".timeline",
                start: "top 65%",
                end: "bottom 65%",
                scrub: 0.5,
              },
            })
            .fromTo(".timeline-progress", { scaleY: 0 }, { scaleY: 1 }, 0)
            .fromTo(".timeline-head", { top: "0%" }, { top: "100%" }, 0);

          gsap.utils.toArray(".timeline-item").forEach((item) => {
            const scrollTrigger = { trigger: item, start: "top 75%" };
            gsap.from(item.querySelector(".timeline-node"), {
              scale: 0,
              duration: 0.6,
              ease: "back.out(2)",
              scrollTrigger,
            });
            gsap.from(item.querySelectorAll(".timeline-score, .timeline-card"), {
              ...(isWide ? { x: (index) => (index ? 60 : -60) } : { y: 40 }),
              opacity: 0,
              duration: 0.9,
              ease: "power2.out",
              scrollTrigger,
            });
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="education" className="flex-center section-padding overflow-x-clip">
      <div className="w-full h-full md:px-10">
        <TitleHeader title="Education" sub="My academic journey" />

        <div className="timeline">
          <div className="timeline-track" aria-hidden="true">
            <div className="timeline-progress" />
            <div className="timeline-head" />
          </div>
          <ol className="space-y-12 lg:space-y-24">
            {education.map(({ school, degree, date, score, scoreLabel, highlights }) => (
              <li key={school} className="timeline-item">
                <div className="timeline-node" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="size-5 md:size-7">
                    <path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
                  </svg>
                </div>
                <div className="timeline-score">
                  <p className="text-3xl md:text-5xl font-bold">{score}</p>
                  <p className="mt-1 text-white-50">{scoreLabel}</p>
                </div>
                <div className="timeline-card card-border">
                  <p className="text-sm text-blue-50">{date}</p>
                  <h3 className="mt-2 text-xl md:text-2xl font-semibold">{school}</h3>
                  <p className="mt-1 text-white-50 md:text-lg">{degree}</p>
                  {highlights && (
                    <ul className="mt-4 list-disc ms-5 space-y-2 text-white-50">
                      {highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {credentialGroups.map(({ name, items }) => (
            <div key={name} className="card-border rounded-xl p-5 md:p-8">
              <h3 className="text-xl font-semibold">{name}</h3>
              <ul className="mt-4 space-y-3">
                {items.map(({ title, detail, url }) => (
                  <li key={title}>
                    <a href={url} target="_blank" rel="noreferrer" className="credential-link">
                      <span className="min-w-0">
                        <span className="block font-medium">{title}</span>
                        <span className="block mt-0.5 text-sm text-white-50">{detail}</span>
                      </span>
                      <span aria-hidden="true">↗</span>
                    </a>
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

export default EducationSection;
