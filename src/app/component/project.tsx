import { ArrowUpRight } from "lucide-react";
import type { ProjectEntry } from "@/content/types";

export default function Project({ project }: { project: ProjectEntry }) {
  const { name, url, sourceUrl, technology, description, summary } = project;

  return (
    <li className="py-8 first:pt-0">
      <article>
        <h3 className="editorial-title">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent)]"
            >
              {name}
              <ArrowUpRight className="ml-1 inline text-[var(--accent)]" size={16} aria-hidden />
            </a>
          ) : (
            name
          )}
        </h3>
        {summary ? (
          <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)] lowercase">{summary}</p>
        ) : null}
        {technology ? (
          <p className="mt-3 text-[13px] leading-relaxed text-[var(--accent)] lowercase">{technology}</p>
        ) : null}
        {description && description.length > 0 ? (
          <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-[var(--muted)] lowercase">
            {description.map((item, index) => (
              <li key={index} className="ml-4 list-disc marker:text-[var(--accent)]">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1 text-sm text-[var(--accent)] hover:underline"
          >
            view source on github <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
      </article>
    </li>
  );
}
