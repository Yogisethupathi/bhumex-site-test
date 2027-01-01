"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

type Props = {
  /** Pass the existing background video and its overlay together, unchanged. */
  children: ReactNode;
  tagline?: ReactNode;
  /** Distance in hero heights. Two means about 200vh. */
  distance?: number;
};

const copy = "Strategic land solutions for industries, warehouses and commercial projects across Tamil Nadu.";

/**
 * Place the site header outside this component. The next white section
 * must be its normal-flow sibling. Only this hero is pinned.
 */
export default function BhumeXHero({ children, tagline = copy, distance }: Props) {
  const stage = useRef<HTMLElement>(null);
  const art = useRef<SVGSVGElement>(null);
  const caption = useRef<HTMLDivElement>(null);

  useLayout(() => {
    gsap.registerPlugin(ScrollTrigger);
    const hero = stage.current!;
    const svg = art.current!;
    const description = caption.current!;
    let width = 0, height = 0;
    const zoom = { progress: 0 };

    // Zoom the SVG camera. Its viewport stays the size of the hero.
    // The middle stem of the m spans x=4485..4791 and y=-638..-73.
    function draw() {
      if (!width || !height) return;
      const t = zoom.progress;
      // Cover the subpixel edge left by the pin transform at release.
      hero.toggleAttribute("data-bx-covered", t >= 1);
      const startWidth = Math.max(7966 / (width < 760 ? 0.86 : 0.55), 1489 * width / (height * 0.26));
      const endWidth = Math.min(296, 545 * width / height);
      // Maintain a steady perceived zoom, with a soft start under the caption.
      const amount = t < 0.2 ? t * t / 0.36 : (t - 0.1) / 0.9;
      const w = startWidth * Math.pow(endWidth / startWidth, amount);
      const h = w * height / width;
      // Interpolate the stem's position on screen, avoiding a sideways whip.
      const center = Math.min(1, t / 0.56);
      const rest = (1 - center) ** 2 * (1 + 2 * center);
      const dx = (4638 - 4043) / startWidth;
      const dy = (-356 + 716.5) / (startWidth * height / width) - 0.1;
      const x = 4638 - w * (0.5 + dx * rest);
      const y = -356 - h * (0.5 + dy * rest);
      svg.setAttribute("viewBox", `${x} ${y} ${w} ${h}`);
    }
    function measure() {
      width = hero.clientWidth;
      height = hero.clientHeight;
      draw();
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(hero);

    const ctx = gsap.context(() => {
      // Load-time blur-and-fade entrance on the BhumeX wordmark & bottom copy
      gsap.fromTo(
        svg,
        { opacity: 0, y: -24, filter: "blur(12px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.95,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "filter,transform,opacity",
          overwrite: "auto"
        }
      );

      gsap.fromTo(
        description,
        { opacity: 0, y: 12, filter: "blur(6px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.75,
          delay: 0.4,
          ease: "power3.out",
          clearProps: "filter,transform,opacity",
          overwrite: "auto"
        }
      );

      const getDistance = () => {
        if (typeof distance === 'number') return Math.max(0.5, distance);
        const w = window.innerWidth;
        return w >= 1024 ? 1.15 : w >= 768 ? 0.95 : 0.8;
      };

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: () => "+=" + Math.round(hero.clientHeight * getDistance()),
          pin: true,
          pinSpacing: true,
          scrub: 0.15,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onRefresh: measure
        }
      });
      timeline.to(description, { opacity: 0, y: -20, duration: 0.15, ease: "power1.out" }, 0)
        .to(zoom, { progress: 1, duration: 1, onUpdate: draw }, 0);
    }, stage);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ctx.revert();
      zoom.progress = 0;
      draw();
    };
  }, [distance]);

  return (
    <section className="bx-zoom-hero" ref={stage} aria-label="BhumeX">
      <style>{`
        .bx-zoom-hero{position:relative;isolation:isolate;background:#102335;color:#fff;overflow:hidden;width:100%;height:100vh;height:100svh;box-sizing:border-box;flex:none}
        .bx-zoom-hero .bx-media,.bx-zoom-hero .bx-title{position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;max-width:none}
        .bx-zoom-hero[data-bx-covered]{background:#fff}
        .bx-zoom-hero[data-bx-covered] .bx-media{opacity:0}
        .bx-zoom-hero .bx-media{z-index:0;overflow:hidden}
        .bx-zoom-hero .bx-media>video{display:block;width:100%;height:100%;object-fit:cover}
        .bx-zoom-hero .bx-title{z-index:1;pointer-events:none}
        .bx-zoom-hero .bx-title svg{display:block;width:100%;height:100%;overflow:hidden}
        .bx-zoom-hero .bx-bottom{position:absolute;z-index:2;left:0;right:0;bottom:clamp(22px,4vw,46px);padding:0 clamp(20px,4vw,56px);display:flex;justify-content:space-between;align-items:flex-end;gap:24px;color:white}
        .bx-zoom-hero .bx-caption-left{margin:0;max-width:34ch;text-align:left;font-size:clamp(14px,1.2vw,19px);font-weight:500;line-height:1.48;letter-spacing:-.01em;color:rgba(255,255,255,.94)}
        .bx-zoom-hero .bx-caption-right{display:flex;flex-direction:column;gap:4px;text-align:right;flex-shrink:0}
        .bx-zoom-hero .bx-caption-right strong{font-size:clamp(11px,.85vw,13px);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff}
        .bx-zoom-hero .bx-caption-right span{font-size:clamp(12px,.9vw,14px);font-weight:500;color:rgba(255,255,255,.84)}
        @media(max-width:759px){.bx-zoom-hero .bx-bottom{flex-direction:column;align-items:flex-start;gap:12px;bottom:20px}.bx-zoom-hero .bx-caption-left{font-size:14px;max-width:34ch}.bx-zoom-hero .bx-caption-right{text-align:left}}
        @media(max-height:480px){.bx-zoom-hero .bx-bottom{bottom:14px}.bx-zoom-hero .bx-caption-left{font-size:13px}}
      `}</style>
      <div className="bx-media">{children}</div>
      <h1 className="bx-title" aria-label="BhumeX">
        <svg ref={art} viewBox="-3150 -3220 14386 6260" aria-hidden="true" focusable="false">
          <path fill="#fff" d={wordmark} />
        </svg>
      </h1>
      <div className="bx-bottom" ref={caption}>
        <p className="bx-caption-left">{tagline}</p>
        <div className="bx-caption-right">
          <strong>TAMIL NADU, INDIA</strong>
          <span>Industrial · Logistics · Commercial</span>
        </div>
      </div>
    </section>
  );
}

// BhumeX lettering outlined in Newsreader, weight 680, optical size 48.
const wordmark = "M346 -1291 418 -1390H819Q979 -1390 1078.5 -1348.0Q1178 -1306 1224.5 -1233.5Q1271 -1161 1271 -1068Q1271 -932 1171.0 -846.0Q1071 -760 910 -745L926 -760Q1131 -747 1246.5 -649.0Q1362 -551 1362 -392Q1362 -279 1304.5 -190.0Q1247 -101 1123.0 -50.5Q999 0 799 0H419L355 -99H707Q807 -99 878.5 -131.0Q950 -163 988.5 -230.0Q1027 -297 1027 -402Q1027 -487 995.0 -552.0Q963 -617 896.5 -654.0Q830 -691 725 -691H354L346 -790H722Q825 -790 886.0 -854.0Q947 -918 947 -1047Q947 -1120 918.0 -1175.0Q889 -1230 827.5 -1260.5Q766 -1291 669 -1291ZM60 0V-38L215 -92V-1298L60 -1351V-1390H564V0ZM2057 -35 2163 -73V-623Q2163 -674 2146.5 -706.0Q2130 -738 2096.0 -753.5Q2062 -769 2010 -769Q1954 -769 1903.5 -753.0Q1853 -737 1813 -711L1792 -740Q1863 -816 1916.5 -862.5Q1970 -909 2015.0 -933.5Q2060 -958 2104.0 -967.0Q2148 -976 2199 -976Q2335 -976 2402.0 -897.0Q2469 -818 2469 -661V-76L2585 -35V0H2057ZM1958 0H1423V-35L1539 -76V-1190Q1525 -1205 1503.0 -1224.0Q1481 -1243 1450.5 -1265.5Q1420 -1288 1381 -1315V-1349L1829 -1461H1853L1845 -1157V-75L1958 -35ZM3020 -318Q3020 -269 3035.0 -239.0Q3050 -209 3081.0 -196.0Q3112 -183 3162 -183Q3214 -183 3261.5 -198.0Q3309 -213 3345 -238L3366 -204Q3298 -132 3247.0 -86.5Q3196 -41 3153.0 -17.5Q3110 6 3067.5 14.5Q3025 23 2975 23Q2844 23 2779.0 -53.5Q2714 -130 2714 -281V-838L2583 -898V-939L3029 -968L3020 -851ZM3323 28 3304 -168V-841L3184 -898V-939L3625 -968L3611 -847V-158Q3621 -149 3637.0 -138.5Q3653 -128 3673.0 -117.0Q3693 -106 3712.5 -95.5Q3732 -85 3750 -78V-46L3348 28ZM4199 -763V-73L4297 -35V0H3777V-35L3893 -76V-725Q3874 -748 3843.5 -775.0Q3813 -802 3765 -833V-864L4153 -981H4177ZM4791 -687V-73L4889 -35V0H4388V-35L4485 -73V-638Q4485 -686 4469.5 -715.0Q4454 -744 4423.0 -757.5Q4392 -771 4346 -771Q4296 -771 4249.5 -757.0Q4203 -743 4166 -719L4146 -749Q4214 -823 4265.5 -867.5Q4317 -912 4360.0 -935.5Q4403 -959 4444.5 -967.5Q4486 -976 4534 -976Q4621 -976 4678.0 -942.0Q4735 -908 4763.0 -844.0Q4791 -780 4791 -687ZM5384 -677V-76L5500 -35V0H4980V-35L5078 -73V-638Q5078 -686 5062.5 -715.0Q5047 -744 5016.0 -757.5Q4985 -771 4938 -771Q4888 -771 4841.5 -757.0Q4795 -743 4758 -719L4738 -749Q4806 -823 4857.5 -867.5Q4909 -912 4952.0 -935.5Q4995 -959 5036.5 -967.5Q5078 -976 5126 -976Q5256 -976 5320.0 -900.0Q5384 -824 5384 -677ZM6033 -979Q6153 -979 6237.5 -930.0Q6322 -881 6370.0 -789.5Q6418 -698 6428 -568H5773V-648L6289 -661L6148 -610Q6143 -714 6126.0 -777.5Q6109 -841 6079.0 -870.0Q6049 -899 6004 -899Q5953 -899 5915.0 -868.5Q5877 -838 5856.0 -766.0Q5835 -694 5835 -570Q5835 -436 5873.0 -350.0Q5911 -264 5982.5 -222.5Q6054 -181 6155 -181Q6204 -181 6246.5 -191.5Q6289 -202 6330.0 -225.0Q6371 -248 6412 -286L6440 -254Q6377 -157 6311.5 -95.0Q6246 -33 6173.5 -3.5Q6101 26 6015 26Q5875 26 5769.5 -34.0Q5664 -94 5605.0 -203.0Q5546 -312 5546 -459Q5546 -599 5602.0 -717.5Q5658 -836 5766.5 -907.5Q5875 -979 6033 -979ZM7175 -645 6715 -90 6877 -39V0H6449V-39L6597 -92L7124 -716L7238 -796L7645 -1300L7482 -1351V-1390H7910V-1351L7763 -1298L7291 -725ZM7461 -92 7106 -597 7083 -625 6609 -1296 6457 -1351V-1390H7189V-1351L7021 -1298L7322 -868L7346 -841L7875 -94L8026 -38V0H7294V-38Z";
