import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function initHeroMotion({ hero }) {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const touch = window.matchMedia("(pointer: coarse)").matches;
  const cleanups = [];
  const pin = hero.querySelector(".hero-pin");
  if (!reducedMotion) hero.classList.add("has-motion");

  // A reload should always start cleanly at the hero. Without this the browser
  // restores the old scroll position before the pinned hero exists, which makes
  // the page jump and plays the entrance animation off-screen.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (!window.location.hash) window.scrollTo(0, 0);
  ScrollTrigger.clearScrollMemory("manual");

  const ctx = gsap.context(() => {
    const letters = gsap.utils.toArray(".title-letter");
    if (!reducedMotion) {
      // Built paused: the hidden start state is applied immediately (before paint),
      // and playback waits for the web fonts so the title never re-flows mid-animation.
      // onComplete re-measures the scroll animation: it must remember the *finished*
      // entrance state (visible, y 0) as its start, not a hidden/mid-fade state,
      // otherwise the top and bottom lines vanish after scrolling away and back.
      const entrance = gsap.timeline({
        defaults: { ease: "expo.out" },
        paused: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
      entrance.fromTo(
        ".site-header",
        { y: -24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.72 },
      );
      entrance.fromTo(
        ".hero-topline, .eyebrow, .hero-intro, .hero-meta, .hero-bottomline, .side-index",
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.075 },
        "-=0.4",
      );
      entrance.fromTo(
        letters,
        { yPercent: 125, rotate: 7, skewY: 5 },
        {
          yPercent: 0,
          rotate: 0,
          skewY: 0,
          duration: 0.95,
          stagger: 0.07,
          ease: "power3.out",
        },
        "-=0.65",
      );
      entrance.fromTo(
        ".title-line-last",
        { x: 90 },
        { x: 0, duration: 0.9, ease: "power3.out" },
        "<",
      );

      let entranceStarted = false;
      const startEntrance = () => {
        if (entranceStarted) return;
        entranceStarted = true;
        clearTimeout(failSafe);
        ScrollTrigger.refresh();
        entrance.play();
      };
      const failSafe = setTimeout(startEntrance, 1000);
      cleanups.push(() => {
        entranceStarted = true;
        clearTimeout(failSafe);
      });
      const fontLoads = document.fonts
        ? Promise.all([
            document.fonts.load('400 1em "Bodoni Moda"'),
            document.fonts.load('700 1em "Bodoni Moda"'),
            document.fonts.load('500 1em "Space Grotesk"'),
          ])
        : Promise.resolve();
      Promise.resolve(fontLoads)
        .catch(() => {})
        .then(() => requestAnimationFrame(startEntrance));
    }

    const role = hero.querySelector(".role-word");
    if (!reducedMotion && role) {
      const roles = ["Frontend", "Full-stack", "Creative", "React"];
      const roleTimeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.15,
        delay: 1.7,
      });
      roles
        .slice(1)
        .concat(roles[0])
        .forEach((word) => {
          roleTimeline
            .to(role, {
              y: -12,
              autoAlpha: 0,
              duration: 0.24,
              ease: "power2.in",
            })
            .call(() => {
              role.textContent = word;
            })
            .fromTo(
              role,
              { y: 12, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.38, ease: "power3.out" },
            );
        });
    }

    if (!reducedMotion) {
      gsap.to(".orbit-one", {
        rotation: 360,
        duration: 34,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".orbit-two", {
        rotation: -360,
        duration: 46,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".geo-disc", {
        rotation: 360,
        duration: 26,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".geo-diamond", {
        rotation: 450,
        duration: 32,
        repeat: -1,
        ease: "none",
      });
      gsap.to(".geo-cross", {
        rotation: -90,
        duration: 14,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".accent-star", {
        rotation: 180,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      hero.querySelectorAll(".draw-path").forEach((path) => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
      });

      let transitionEntered = false;
      const scroll = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => `+=${window.innerHeight * (touch ? 1.5 : 2)}`,
          scrub: 1,
          pin,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!transitionEntered && self.progress >= 0.48) {
              window.dispatchEvent(
                new CustomEvent("portfolio:transition", {
                  detail: { direction: "forward" },
                }),
              );
              transitionEntered = true;
            } else if (transitionEntered && self.progress < 0.42) {
              window.dispatchEvent(
                new CustomEvent("portfolio:transition", {
                  detail: { direction: "reverse" },
                }),
              );
              transitionEntered = false;
            }
          },
        },
      });
      scroll
        .to(
          ".title-line-first",
          {
            xPercent: -12,
            yPercent: -24,
            scale: 1.08,
            transformOrigin: "50% 50%",
            ease: "none",
          },
          0,
        )
        .to(
          ".title-line-last",
          {
            xPercent: 16,
            yPercent: 12,
            scale: 1.16,
            rotation: -5,
            transformOrigin: "50% 50%",
            ease: "none",
          },
          0,
        )
        .to(".hero-title", { yPercent: -7, scale: 1.13, ease: "none" }, 0)
        .fromTo(
          ".hero-meta, .eyebrow, .hero-intro",
          { y: 0, autoAlpha: 1 },
          { y: -80, autoAlpha: 0, ease: "none", immediateRender: false },
          0.05,
        )
        .fromTo(
          ".hero-topline",
          { y: 0, autoAlpha: 1 },
          { y: -45, autoAlpha: 0.3, ease: "none", immediateRender: false },
          0,
        )
        .fromTo(
          ".hero-bottomline",
          { y: 0, autoAlpha: 1 },
          { y: 38, autoAlpha: 0.25, ease: "none", immediateRender: false },
          0,
        )
        .to(
          ".orbit-one",
          {
            scale: 1.42,
            xPercent: 14,
            yPercent: -13,
            rotation: 24,
            ease: "none",
          },
          0,
        )
        .to(
          ".orbit-two",
          {
            scale: 1.3,
            xPercent: -12,
            yPercent: 8,
            rotation: -20,
            ease: "none",
          },
          0,
        )
        .to(
          ".geo-disc",
          { xPercent: 110, yPercent: 110, scale: 2.1, ease: "none" },
          0,
        )
        .to(
          ".geo-diamond",
          { xPercent: -125, yPercent: 40, rotation: 160, ease: "none" },
          0,
        )
        .to(".hero-title", { autoAlpha: 0, duration: 0.18, ease: "none" }, 0.36)
        .to(
          ".draw-path",
          { strokeDashoffset: 0, ease: "none", stagger: 0.1 },
          0,
        )
        .fromTo(
          ".hero-scroll-copy",
          { clipPath: "inset(100% 0 0 0)", y: 50, autoAlpha: 0 },
          { clipPath: "inset(0% 0 0 0)", y: 0, autoAlpha: 1, ease: "none" },
          0.48,
        )
        .fromTo(
          ".scroll-copy-kicker, .scroll-copy-mark",
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 0.62, stagger: 0.08, ease: "none" },
          0.62,
        )
        .to(".hero-scroll-copy p", { y: -20, scale: 1.04, ease: "none" }, 0.64)
        .to(".scroll-progress i", { scaleY: 1, ease: "none" }, 0);

      if (!touch) {
        const glow = pin.querySelector(".pointer-glow");
        const orbitOne = pin.querySelector(".orbit-one");
        const orbitTwo = pin.querySelector(".orbit-two");
        const cross = pin.querySelector(".geo-cross");
        const diamond = pin.querySelector(".geo-diamond");
        const glowX = gsap.quickTo(glow, "x", {
          duration: 0.8,
          ease: "power3.out",
        });
        const glowY = gsap.quickTo(glow, "y", {
          duration: 0.8,
          ease: "power3.out",
        });
        const orbitOneX = gsap.quickTo(orbitOne, "x", {
          duration: 1,
          ease: "power3.out",
        });
        const orbitOneY = gsap.quickTo(orbitOne, "y", {
          duration: 1,
          ease: "power3.out",
        });
        const orbitTwoX = gsap.quickTo(orbitTwo, "x", {
          duration: 1.15,
          ease: "power3.out",
        });
        const orbitTwoY = gsap.quickTo(orbitTwo, "y", {
          duration: 1.15,
          ease: "power3.out",
        });
        const crossX = gsap.quickTo(cross, "x", {
          duration: 0.8,
          ease: "power3.out",
        });
        const crossY = gsap.quickTo(cross, "y", {
          duration: 0.8,
          ease: "power3.out",
        });
        const diamondX = gsap.quickTo(diamond, "x", {
          duration: 1.1,
          ease: "power3.out",
        });
        const diamondY = gsap.quickTo(diamond, "y", {
          duration: 1.1,
          ease: "power3.out",
        });
        const pointerMove = (event) => {
          const bounds = pin.getBoundingClientRect();
          glowX(event.clientX - bounds.left);
          glowY(event.clientY - bounds.top);
          orbitOneX((event.clientX / innerWidth - 0.5) * -26);
          orbitOneY((event.clientY / innerHeight - 0.5) * -20);
          orbitTwoX((event.clientX / innerWidth - 0.5) * 34);
          orbitTwoY((event.clientY / innerHeight - 0.5) * 26);
          crossX((event.clientX / innerWidth - 0.5) * 42);
          crossY((event.clientY / innerHeight - 0.5) * 30);
          diamondX((event.clientX / innerWidth - 0.5) * -28);
          diamondY((event.clientY / innerHeight - 0.5) * -32);
        };
        pin.addEventListener("pointermove", pointerMove, { passive: true });
        cleanups.push(() => {
          pin.removeEventListener("pointermove", pointerMove);
          gsap.killTweensOf([glow, orbitOne, orbitTwo, cross, diamond]);
        });

        letters.forEach((letter) => {
          const enter = () =>
            gsap.to(letter, {
              y: -14,
              rotate: gsap.utils.random(-7, 7),
              scaleY: 1.13,
              color: "#72bceb",
              duration: 0.42,
              ease: "back.out(2.2)",
              overwrite: true,
            });
          const leave = () =>
            gsap.to(letter, {
              y: 0,
              rotate: 0,
              scaleY: 1,
              clearProps: "color",
              duration: 0.6,
              ease: "elastic.out(1,0.45)",
              overwrite: true,
            });
          letter.addEventListener("pointerenter", enter);
          letter.addEventListener("pointerleave", leave);
          cleanups.push(() => {
            letter.removeEventListener("pointerenter", enter);
            letter.removeEventListener("pointerleave", leave);
            gsap.killTweensOf(letter);
          });
        });
      }
    } else {
      gsap.set(".hero-scroll-copy", { autoAlpha: 0 });
      gsap.set(".draw-path", { strokeDashoffset: 0 });
    }

    let lenis;
    if (!reducedMotion) {
      lenis = new Lenis({
        autoRaf: false,
        smoothWheel: true,
        duration: 1.15,
        wheelMultiplier: 0.85,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      });
      cleanups.push(() =>
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === hero) trigger.kill();
        }),
      );
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  });

  return () => {
    cleanups.forEach((cleanup) => cleanup());
    ctx.revert();
    hero.classList.remove("has-motion");
  };
}
