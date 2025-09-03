import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSection({ text, className }) {
  const sectionRef = useRef();
  const titleRef = useRef();
  const backgroundRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background parallax
      gsap.to(backgroundRef.current, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        }
      });

      // Text reveal animation
      gsap.fromTo(titleRef.current, 
        { 
          opacity: 0,
          y: 100,
          scale: 0.8,
          rotationX: 90,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotationX: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "top 25%",
            toggleActions: "play none none reverse",
          }
        }
      );

      // Section scale effect on scroll
      gsap.fromTo(sectionRef.current,
        { scale: 0.95 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "top top",
            scrub: 1,
          }
        }
      );

      // Color shift effect
      const colors = {
        feature1: ["#ff1500ff", "#ffaea0ff"],
        feature2: ["#4800ffff", "#b795ffff"],
        feature3: ["#99ff00ff", "#d4ff8aff"]
      };

      if (colors[className.split(' ')[0]]) {
        gsap.to(backgroundRef.current, {
          background: `linear-gradient(135deg, ${colors[className.split(' ')[0]][0]}, ${colors[className.split(' ')[0]][1]})`,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top center",
            end: "bottom center",
            scrub: 1,
          }
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, [className]);

  return (
    <section ref={sectionRef} className={`feature-section ${className}`}>
      <div ref={backgroundRef} className="feature-background"></div>
      <div className="feature-content">
        <h2 ref={titleRef} className="feature-title">{text}</h2>
        <div className="feature-overlay"></div>
      </div>
    </section>
  );
}