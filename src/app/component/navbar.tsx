"use client";

import { SceneLink } from "./scene";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import type { NavEntry } from "@/content/types";
import SocialLinks from "./social-links";

const links: NavEntry[] = [{ href: "/", name: "home" }, ...site.nav];

export default function Navbar() {
  const path = usePathname();
  if (path === "/") return null;

  return (
    <header className="site-column scene-header">
      <nav aria-label="Primary" className="scene-nav">
        {links.map(({ name, href, external }) => {
          const active = path === href || path.startsWith(href + "/");
          return (
            <SceneLink
              key={href}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-current={active ? "page" : undefined}
              data-scene={name}
              className="scene-paper"
            >
              {name}
              {external && <ArrowUpRight size={13} aria-hidden />}
            </SceneLink>
          );
        })}
      </nav>
      <SocialLinks />
    </header>
  );
}
