import { SceneLink } from "./component/scene";
import { site } from "@/content/site";
import SocialLinks from "./component/social-links";
import styles from "./home.module.css";

export default function Home() {
  const { hero, currently, nav } = site;

  return (
    <div className={`scenes-home ${styles.home}`}>
      <header className={styles.intro}>
        <h1>{hero.greeting}.</h1>
        {currently.map(({ lead, org, orgUrl, tail }) => (
          <p key={org}>
            {lead}{" "}
            {orgUrl ? <a href={orgUrl} target="_blank" rel="noopener noreferrer">{org}</a> : org}
            {tail}
          </p>
        ))}
        {hero.lines.map((line) => <p key={line}>{line}</p>)}
        <SocialLinks />
      </header>

      <nav className={styles.scenes} aria-label="Scenes">
        {nav.map(({ href, name, external }, index) => (
          <SceneLink
            key={href}
            href={href}
            className={styles.scene}
            data-scene={name}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            aria-label={external ? `${name} (pdf, opens in new tab)` : name}
          >
            <span className={`scene-paper ${styles.card}`}>
              <span className={styles.caption}>
                <span className={styles.number}>scene {String(index + 1).padStart(2, "0")}</span>
                <span className={styles.title}>{name}</span>
              </span>
            </span>
          </SceneLink>
        ))}
      </nav>
    </div>
  );
}
