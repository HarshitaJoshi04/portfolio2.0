
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import MagneticButton from "../components/MagneticButton.jsx";
import { initHeroMotion } from "../animations/heroMotion.js";

export default function Hero() {
  const hero = useRef(null);

  useEffect(() => initHeroMotion({ hero: hero.current }), []);

  const first = "Harshita".split("");
  const last = "Joshi".split("");

  return (
    <main
      id="top"
      className="hero relative w-full min-h-[100svh] overflow-hidden"
      ref={hero}
    >
      <div className="hero-pin relative w-full min-h-[100svh] flex flex-col justify-between">

        {/* Background effects */}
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

        {/* Decorative elements */}
        <div className="orbit orbit-one" aria-hidden="true">
          <span />
        </div>

        <div className="orbit orbit-two" aria-hidden="true">
          <span />
        </div>

        <div className="geo geo-disc" aria-hidden="true">
          <i />
        </div>

        <div className="geo geo-cross" aria-hidden="true">+</div>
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

        {/* Top information */}
        <div className="hero-topline w-full flex items-start justify-between gap-3 px-5 sm:px-8 md:px-12 lg:px-16 pt-5 sm:pt-7">

          <span className="text-[10px] sm:text-xs md:text-sm">
            Independent developer
            <br />
            based in India
          </span>

          <span className="topline-center hidden sm:block text-center text-[10px] sm:text-xs md:text-sm">
            Designing with feeling
            <br />
            Building for the web
          </span>

          <span className="topline-year text-[10px] sm:text-xs md:text-sm whitespace-nowrap">
            Portfolio / 2026
          </span>
        </div>

        {/* Main hero content */}
        <div className="hero-content w-full max-w-full px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 mx-auto">

          <p className="eyebrow text-[10px] sm:text-xs md:text-sm flex items-center flex-wrap gap-2">
            <span className="eyebrow-line" />
            A little imagination goes a long way
          </p>

          <p className="hero-intro text-sm sm:text-base md:text-lg">
            I’m
          </p>

          {/* Name */}
          <h1
            className="hero-title w-full"
            aria-label="Harshita Joshi"
          >
            <span className="title-line title-line-first flex whitespace-nowrap">
              {first.map((letter, index) => (
                <span className="letter-mask" key={`${letter}-${index}`}>
                  <span className="title-letter">{letter}</span>
                </span>
              ))}
            </span>

            <span className="title-line title-line-last flex whitespace-nowrap">
              {last.map((letter, index) => (
                <span className="letter-mask" key={`${letter}-${index}`}>
                  <span className="title-letter">{letter}</span>
                </span>
              ))}

              <span className="title-period">.</span>
            </span>
          </h1>

          {/* Description and CTA */}
          <div className="hero-meta w-full flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 sm:gap-4 md:gap-6 mt-6 sm:mt-8">

            <p className="hero-description text-sm sm:text-base md:text-lg">
              I craft digital experiences
              <br />
              with a human touch<span className="accent-star">✳</span>
            </p>

            <p className="role-label text-xs sm:text-sm">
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
              className="hero-cta interactive shrink-0"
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

        {/* Bottom information */}
        <div className="hero-bottomline w-full flex items-end justify-between gap-3 px-5 sm:px-8 md:px-12 lg:px-16 pb-5 sm:pb-7">

          <span className="scroll-hint text-[10px] sm:text-xs md:text-sm flex items-center gap-1">
            <ArrowDownRight size={16} />
            Scroll to explore
          </span>

          <span className="bottom-note hidden sm:block text-xs md:text-sm">
            Thoughtful details.
            <br />
            Delightful by design.
          </span>

          <span className="coordinates text-[9px] sm:text-xs md:text-sm whitespace-nowrap">
            26° 12' N&nbsp; 78° 10' E
          </span>
        </div>

        {/* Side index */}
        <span className="side-index hidden sm:block">
          01 <i /> 04
        </span>

        {/* Scroll content */}
        <div className="hero-scroll-copy hidden lg:block" aria-hidden="true">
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
