"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
let motionOn = false;
let reduced = false;
const done = new WeakSet<Element>();
const titles = new WeakSet<Element>();

export function isReduced() {
  return reduced;
}

/** Pecah teks menjadi <span class="c"> per karakter (idempoten). */
function splitChars(el: HTMLElement) {
  if (el.dataset.split) return;
  el.dataset.split = "1";
  el.dataset.splitText = (el.textContent || "").replace(/\s+/g, " ").trim();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let n: Node | null;
  while ((n = walker.nextNode())) nodes.push(n as Text);
  let idx = 0;
  nodes.forEach((tn) => {
    const frag = document.createDocumentFragment();
    String(tn.textContent || "")
      .split(/(\s+)/)
      .forEach((part) => {
        if (part === "") return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        const word = document.createElement("span");
        word.className = "word";
        for (let i = 0; i < part.length; i++) {
          const c = document.createElement("span");
          c.className = "c";
          c.textContent = part[i];
          (c as HTMLElement).style.transitionDelay = idx * 0.028 + "s";
          word.appendChild(c);
          idx++;
        }
        frag.appendChild(word);
      });
    tn.parentNode?.replaceChild(frag, tn);
  });
}

function revealEl(el: Element) {
  if (done.has(el)) return;
  done.add(el);
  const grid = el.closest(".portfolio__grid,.team__grid");
  const delay = grid ? (Array.prototype.indexOf.call(grid.children, el) % 3) * 0.09 : 0;
  gsap.to(el, {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    duration: 0.9,
    ease: "power3.out",
    delay,
    immediateRender: false,
    overwrite: "auto",
    onComplete: () => {
      el.classList.add("in");
      gsap.set(el, { clearProps: "transform,opacity" });
    },
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
}

function revealTitle(el: Element) {
  if (titles.has(el)) return;
  titles.add(el);
  const chars = el.querySelectorAll(".c");
  if (!chars.length) return;
  gsap.to(chars, {
    opacity: 1,
    x: 0,
    duration: 0.55,
    ease: "power3.out",
    stagger: 0.026,
    immediateRender: false,
    onComplete: () => {
      el.classList.add("in");
      gsap.set(chars, { clearProps: "transform,opacity" });
    },
    scrollTrigger: { trigger: el, start: "top 88%", once: true },
  });
}

/** Pindai ulang elemen reveal baru (mis. setelah filter portofolio). */
export function rescan(root: ParentNode = document) {
  if (reduced) {
    root
      .querySelectorAll(".fade-top,.fade-left,.fade-right,.title-anim")
      .forEach((el) => el.classList.add("in"));
    return;
  }
  if (!motionOn) return;
  root.querySelectorAll(".title-anim").forEach((el) => splitChars(el as HTMLElement));
  root.querySelectorAll(".fade-top,.fade-left,.fade-right").forEach(revealEl);
  root.querySelectorAll(".title-anim").forEach(revealTitle);
}

function heroIntro() {
  if (reduced || !motionOn) return;
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  ["1", "2", "3"].forEach((hd, i) => {
    const el = document.querySelector(`[data-hd="${hd}"]`);
    if (el) tl.fromTo(el, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.7 }, i * 0.12);
  });
  const t = document.querySelector(".banner-title") as HTMLElement | null;
  if (t) {
    splitChars(t);
    titles.add(t);
    const chars = t.querySelectorAll(".c");
    if (chars.length)
      tl.fromTo(
        chars,
        { opacity: 0, x: 34 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.022, ease: "power2.out" },
        0.15
      );
    tl.set(t, { opacity: 1 });
  }
  const thumb = document.querySelector(".banner-thumb");
  if (thumb && window.innerWidth > 991)
    tl.fromTo(
      thumb,
      { opacity: 0, scale: 0.86 },
      { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
      0
    );
}

/** Inisialisasi seluruh mesin animasi halaman. Panggil sekali saat mount. */
export function initMotion() {
  reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const banner = document.querySelector(".banner") as HTMLElement | null;

  // gsap diimpor sebagai modul (bukan window.gsap); fallback hanya untuk reduced-motion.
  if (reduced) {
    // fallback CSS: tampilkan semua
    document
      .querySelectorAll(".fade-top,.fade-left,.fade-right,.title-anim")
      .forEach((el) => el.classList.add("in"));
    if (banner) banner.classList.add("ready");
    return;
  }

  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  motionOn = true;
  document.documentElement.classList.add("gsap-anim");

  const thumb = document.querySelector(".banner-thumb") as HTMLElement | null;
  if (banner && thumb && window.innerWidth > 576) {
    gsap.fromTo(
      thumb,
      { xPercent: -50, yPercent: -60, scale: 1, opacity: 1 },
      {
        xPercent: -50,
        yPercent: 50,
        scale: 2,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: banner, start: "center center", end: "+=100%", scrub: true },
      }
    );
  }
  const star = document.querySelector(".banner-star");
  if (star && banner && window.innerWidth > 767) {
    gsap.to(star, {
      yPercent: -140,
      ease: "none",
      scrollTrigger: { trigger: banner, start: "top top", end: "bottom top", scrub: true },
    });
  }

  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      if (banner) banner.classList.add("ready");
      heroIntro();
    })
  );

  rescan();
}
