import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "../components/MagneticButton.jsx";
import { initHeroMotion } from "../animations/heroMotion.js";

export default function Hero() {
  const hero = useRef(null);
  // Layout effect: the hidden start state is applied before the first paint,
  // so the hero never flashes visible -> hidden -> animates on reload.
  useLayoutEffect(() => initHeroMotion({ hero: hero.current }), []);

  const first = "Harshita".split("");
  const last = "Joshi".split("");
  return (
    <main id="top" className="hero" ref={hero}>
      <div className="hero-pin">
        <div className="hero-grain" aria-hidden="true" />
        <div className="pointer-glow" aria-hidden="true" />
        <div className="particles" aria-hidden="true">
          {Array.from({ length: 22 }, (_, index) => (
            <i
              className="particle"
              key={index}
              style={{
                "--particle-x": `${(index * 47 + 9) % 100}%`,
                "--particle-y": `${(index * 67 + 11) % 92}%`,
                "--particle-size": `${index % 4 === 0 ? 3 : 2}px`,
                "--particle-duration": `${4.2 + (index % 6) * 0.7}s`,
                "--particle-delay": `${(index % 7) * -0.8}s`,
              }}
            />
          ))}
        </div>
        <div className="orbit orbit-one" aria-hidden="true">
          <span />
        </div>
        <div className="orbit orbit-two" aria-hidden="true">
          <span />
        </div>
        <div className="geo geo-disc" aria-hidden="true">
          <i />
        </div>
        <div className="geo geo-cross" aria-hidden="true">
          +
        </div>
        <div className="geo geo-diamond" aria-hidden="true" />
        <svg
          className="hero-drawing"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            className="draw-path draw-path-one"
            d="M-120 596 C128 318 259 260 489 359 C730 462 754 763 1037 626 C1217 539 1301 269 1538 188"
          />
          <path
            className="draw-path draw-path-two"
            d="M-92 758 C201 689 319 496 554 496 C765 496 882 768 1106 735 C1265 711 1349 528 1530 485"
          />
          <path
            className="draw-path draw-path-three"
            d="M191 -80 C235 112 354 165 541 113 C775 47 922 126 969 315 C1009 480 1166 516 1325 432"
          />
        </svg>
        <span className="scroll-progress" aria-hidden="true">
          <i />
        </span>
        <div className="hero-topline">
          <span>
            Independent developer
            <br />
            based in India
          </span>
          <span className="topline-center">
            Designing with feeling
            <br />
            Building for the web
          </span>
          <span className="topline-year">Portfolio / 2026</span>
        </div>
        <div className="hero-content">
          <p className="eyebrow">
            <span className="eyebrow-line" /> A little imagination goes a long
            way
          </p>
          <p className="hero-intro">I’m</p>
          <h1 className="hero-title" aria-label="Harshita Joshi">
            <span className="title-line title-line-first">
              {first.map((letter, index) => (
                <span className="letter-mask" key={`${letter}-${index}`}>
                  <span className="title-letter">{letter}</span>
                </span>
              ))}
            </span>
            <span className="title-line title-line-last">
              {last.map((letter, index) => (
                <span className="letter-mask" key={`${letter}-${index}`}>
                  <span className="title-letter">{letter}</span>
                </span>
              ))}
              <span className="title-period">.</span>
            </span>
          </h1>
          <div className="hero-meta">
            <p className="hero-description">
              I craft digital experiences
              <br />
              with a human touch<span className="accent-star">✳</span>
            </p>
            <p className="role-label">
              Currently creating as
              <br />
              <span className="role-word">Frontend</span>
              <span className="role-cursor">/</span>
            </p>
            <MagneticButton
              as="a"
              href="mailto:hello@harshitajoshi.dev?subject=Let%E2%80%99s%20make%20something"
              data-cursor="view"
              data-sound-click
              className="hero-cta interactive"
              aria-label="Start a project by email"
            >
              <span className="cta-label">
                Let’s make
                <br />
                something
              </span>
              <span className="cta-icon">
                <ArrowUpRight size={20} />
              </span>
            </MagneticButton>
          </div>
        </div>
        <div className="hero-bottomline">
          <span className="scroll-hint">
            <ArrowDownRight size={16} /> Scroll to explore
          </span>
          <span className="bottom-note">
            Thoughtful details.
            <br />
            Delightful by design.
          </span>
          <span className="coordinates">26° 12' N&nbsp; 78° 10' E</span>
        </div>
        <span className="side-index">
          01 <i /> 04
        </span>
        <div className="hero-scroll-copy" aria-hidden="true">
          <span className="scroll-copy-kicker">
            A point of view in progress
          </span>
          <p>
            Made with
            <br />
            <em>intent.</em>
          </p>
          <span className="scroll-copy-mark">
            HJ <i>✳</i> / CREATIVE DEVELOPER
          </span>
        </div>
      </div>
    </main>
  );
}
