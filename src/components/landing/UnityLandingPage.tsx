"use client";

import { useEffect, useRef } from "react";

import { UnityLandingContent } from "./UnityLandingContent";

const donutSegments = [
  { v: 35, c: "#c9a84c", lbl: "Subscription", chf: "CHF 35.00" },
  { v: 47.17, c: "#0f1f3d", lbl: "Claims avoidance", chf: "CHF 47.17" },
  { v: 9.33, c: "#2d4f96", lbl: "Retention uplift", chf: "CHF 9.33" },
  { v: 3.4, c: "#6b84c4", lbl: "Cross-sell uplift", chf: "CHF 3.40" },
  { v: 3.5, c: "#a0b4e0", lbl: "B2B intelligence (Yr 2)", chf: "CHF 3.50" },
  { v: 39.55, c: "#d8e2f4", lbl: "Operating costs", chf: "−CHF 39.55" },
] as const;

export function UnityLandingPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const C = cursorRef.current;
    const CR = cursorRingRef.current;
    if (!root || !C || !CR) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      C.style.left = `${mx}px`;
      C.style.top = `${my}px`;
    };

    const tick = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      CR.style.left = `${rx}px`;
      CR.style.top = `${ry}px`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    document.addEventListener("mousemove", onMove);

    const hoverTargets = root.querySelectorAll("a,button,.kcard,.pcard,.titem,.dleg-item");
    const onEnter = () => {
      C.style.width = "20px";
      C.style.height = "20px";
      CR.style.opacity = "0.7";
    };
    const onLeave = () => {
      C.style.width = "10px";
      C.style.height = "10px";
      CR.style.opacity = "0.35";
    };
    hoverTargets.forEach((el) => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    const obs = new IntersectionObserver(
      (entries) => {
        for (const x of entries) {
          if (x.isIntersecting) {
            x.target.classList.add("visible");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" },
    );
    root.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

    const onScroll = () => {
      let cur = "";
      root.querySelectorAll("section[id]").forEach((s) => {
        const el = s as HTMLElement;
        if (window.scrollY >= el.offsetTop - 200) {
          cur = el.id;
        }
      });
      root.querySelectorAll(".nav-links a").forEach((a) => {
        const link = a as HTMLAnchorElement;
        if (link.getAttribute("href") === `#${cur}`) {
          link.style.color = "var(--navy)";
        } else {
          link.style.color = "";
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const svg = root.querySelector<SVGSVGElement>("#DSvg");
    const DV = root.querySelector<HTMLElement>("#DV");
    const DL = root.querySelector<HTMLElement>("#DL");
    const legend = root.querySelector<HTMLElement>("#DLegend");

    const cleanupDonut: Array<() => void> = [];

    if (svg && DV && DL && legend) {
      const segs = donutSegments;
      const total = segs.reduce((s, x) => s + x.v, 0);
      const cx = 130;
      const cy = 130;
      const OR = 110;
      const IR = 68;
      const GAP = 2.5;

      const p2xy = (deg: number, r: number) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
      };

      const arc = (s: number, e: number, oR: number, iR: number) => {
        const lg = e - s > 180 ? 1 : 0;
        const go = GAP * 0.5 * (180 / (Math.PI * oR));
        const gi = GAP * 0.5 * (180 / (Math.PI * iR));
        const o1 = p2xy(s + go, oR);
        const o2 = p2xy(e - go, oR);
        const i2 = p2xy(e - gi, iR);
        const i1 = p2xy(s + gi, iR);
        return `M${o1.x},${o1.y} A${oR},${oR} 0 ${lg} 1 ${o2.x},${o2.y} L${i2.x},${i2.y} A${iR},${iR} 0 ${lg} 0 ${i1.x},${i1.y} Z`;
      };

      let angle = 0;
      const paths: SVGPathElement[] = [];

      segs.forEach((seg, i) => {
        const sweep = (seg.v / total) * 360;
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", arc(angle, angle + sweep, OR, IR));
        path.setAttribute("fill", seg.c);
        path.style.cssText = "cursor:pointer;transition:opacity .2s,transform .2s;transform-origin:130px 130px";

        const enter = () => {
          DV.textContent = seg.chf;
          DL.textContent = seg.lbl;
          paths.forEach((p, j) => {
            p.style.opacity = j === i ? "1" : "0.3";
          });
          const li = legend.querySelector<HTMLElement>(`.dleg-item[data-i="${i}"]`);
          if (li) li.style.background = "rgba(15,31,61,.06)";
        };
        const leave = () => {
          DV.textContent = "CHF 98";
          DL.innerHTML = "total value<br />per subscriber/mo";
          paths.forEach((p) => {
            p.style.opacity = "1";
          });
          legend.querySelectorAll(".dleg-item").forEach((li) => {
            (li as HTMLElement).style.background = "";
          });
        };

        path.addEventListener("mouseenter", enter);
        path.addEventListener("mouseleave", leave);
        cleanupDonut.push(() => {
          path.removeEventListener("mouseenter", enter);
          path.removeEventListener("mouseleave", leave);
        });

        svg.appendChild(path);
        paths.push(path);
        angle += sweep;
      });

      legend.querySelectorAll<HTMLElement>(".dleg-item").forEach((li) => {
        const idx = Number.parseInt(li.dataset.i ?? "", 10);
        if (Number.isNaN(idx)) return;
        const enter = () => {
          const seg = segs[idx];
          if (!seg) return;
          DV.textContent = seg.chf;
          DL.textContent = seg.lbl;
          paths.forEach((p, j) => {
            p.style.opacity = j === idx ? "1" : "0.3";
          });
        };
        const leave = () => {
          DV.textContent = "CHF 98";
          DL.innerHTML = "total value<br />per subscriber/mo";
          paths.forEach((p) => {
            p.style.opacity = "1";
          });
        };
        li.addEventListener("mouseenter", enter);
        li.addEventListener("mouseleave", leave);
        cleanupDonut.push(() => {
          li.removeEventListener("mouseenter", enter);
          li.removeEventListener("mouseleave", leave);
        });
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      obs.disconnect();
      cleanupDonut.forEach((fn) => fn());
      if (svg) svg.replaceChildren();
    };
  }, []);

  return (
    <div ref={rootRef} className="u-landing">
      <div ref={cursorRef} className="cursor" />
      <div ref={cursorRingRef} className="cursor-ring" />
      <UnityLandingContent />
    </div>
  );
}
