"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ComponentProps } from "react";
import { site } from "@/content/site";

const easing = "cubic-bezier(.2,.75,.25,1)";
let departure: { href: string; rect: DOMRect; time: number } | undefined;

export function SceneLink(props: ComponentProps<typeof Link>) {
  const link = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      {...props}
      ref={link}
      onNavigate={() => {
        const anchor = link.current;
        if (!anchor || anchor.pathname === location.pathname) return;

        const source = anchor.pathname === "/"
          ? document.querySelector(".scene-heading, .page-title")
          : anchor.querySelector(".scene-paper, .editorial-title");
        departure = {
          href: anchor.pathname,
          rect: (source ?? anchor).getBoundingClientRect(),
          time: performance.now(),
        };
      }}
    />
  );
}

function reveal(node: Element | null, delay = 70) {
  node?.animate(
    [{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }],
    { duration: 270, easing, delay, fill: "backwards" },
  );
}

function expandCard(title: Element, from: DOMRect, fromHome: boolean) {
  const to = title.getBoundingClientRect();
  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  const timing = { duration: fromHome ? 460 : 360, easing };
  // Stretch the stock independently so the type keeps its proportions.
  title.querySelector(".scene-backdrop")?.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width}, ${from.height / to.height})` },
      { transform: "none" },
    ],
    timing,
  );
  title.querySelector(".scene-label")?.animate(
    [
      { transform: `translate(${x}px, ${y}px) scale(${fromHome ? .75 : .3})`, opacity: fromHome ? 1 : 0 },
      { transform: "none", opacity: 1 },
    ],
    timing,
  );
}

function returnToDeck(home: Element, previous: string, from?: DOMRect) {
  reveal(home.querySelector("header"), 0);
  const section = previous.split("/")[1];
  const card = home.querySelector(`[data-scene="${section}"] .scene-paper`);
  if (!card || !from || from.bottom <= 0) return;

  // Let the other cards deal normally while this one returns from its page.
  card.getAnimations().forEach((animation) => {
    if (animation instanceof CSSAnimation) animation.finish();
  });
  const to = card.getBoundingClientRect();
  const x = from.left - to.left + (from.width - to.width) / 2;
  const y = from.top - to.top + (from.height - to.height) / 2;
  const scale = Math.min(1.45, from.width / to.width, (innerWidth - 36) / to.width);
  card.animate(
    [
      { translate: `${x}px ${y}px`, scale, rotate: "4deg" },
      { translate: "0 0", scale: 1, rotate: "0deg" },
    ],
    { duration: 430, easing },
  );
}

// The layout persists across routes, including browser back/forward navigation.
export function SceneTransitions() {
  const path = usePathname();
  const lastPath = useRef(path);

  useLayoutEffect(() => {
    const previous = lastPath.current;
    if (previous === path) return;
    lastPath.current = path;
    const start = departure;
    departure = undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const main = document.querySelector(".site-main");
    if (!main) return;
    const from = start?.href === path && performance.now() - start.time < 1800
      ? start.rect
      : undefined;
    if (!from && window.scrollY > 0) return;
    const home = main.querySelector(".scenes-home");
    if (home) {
      returnToDeck(home, previous, from);
      return;
    }

    const title = main.querySelector(".scene-heading");
    if (title) {
      const tab = document.querySelector(".scene-nav [aria-current]");
      const origin = from ?? tab?.getBoundingClientRect();
      if (origin && origin.bottom > 0) expandCard(title, origin, previous === "/");
      reveal(title.nextElementSibling, 100);
      return;
    }

    const heading = main.querySelector("article h1");
    if (!heading) return;
    const to = heading.getBoundingClientRect();
    if (from) {
      heading.animate(
        [
          {
            translate: `${from.left - to.left}px ${from.top - to.top}px`,
            scale: Math.min(0.65, from.width / to.width),
            transformOrigin: "top left",
          },
          { translate: "0 0", scale: 1, transformOrigin: "top left" },
        ],
        { duration: 350, easing },
      );
    } else {
      reveal(heading, 0);
    }
    reveal(heading.nextElementSibling);
    reveal(main.querySelector(".blog-markdown"), 110);
    reveal(main.querySelector("aside"));
  }, [path]);

  return null;
}

export function SceneTitle({ name }: { name: "blog" | "experience" }) {
  const number = site.nav.findIndex((entry) => entry.name === name) + 1;

  return (
    <h1 className="scene-heading" data-scene={name}>
      <span className="scene-backdrop scene-paper" aria-hidden />
      <span className="scene-label">
        <span>scene {String(number).padStart(2, "0")}</span>
        {name}
      </span>
    </h1>
  );
}
