// Retro pixel post card: hard border + hard shadow + blinking pixel block.
// Replaces the previous minimal list-style card.
import { slugifyStr } from "@utils/slugify";
import Datetime from "./Datetime";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  frontmatter: CollectionEntry<"blog">["data"];
  secHeading?: boolean;
}

export default function Card({ href, frontmatter, secHeading = true }: Props) {
  const { title, pubDatetime, modDatetime, description } = frontmatter;

  const headerProps = {
    style: { viewTransitionName: slugifyStr(title) },
    className:
      "font-pixel-heading text-sm leading-loose break-words text-pixel-text group-hover:text-pixel-accent sm:text-base dark:text-pixel-text-dark dark:group-hover:text-pixel-accent-dark",
  };

  return (
    <li className="my-6">
      <article className="border-2 border-pixel-border bg-pixel-surface p-4 shadow-pixel hover:border-pixel-accent hover:shadow-pixel-lg dark:border-pixel-border-dark dark:bg-pixel-surface-dark dark:hover:border-pixel-accent-dark">
        <a
          href={href}
          className="group block no-underline focus-visible:no-underline"
        >
          <span
            className="card-pixel group-hover:animate-pixel-blink"
            aria-hidden="true"
          />
          {secHeading ? (
            <h2 {...headerProps}>{title}</h2>
          ) : (
            <h3 {...headerProps}>{title}</h3>
          )}
        </a>
        <Datetime pubDatetime={pubDatetime} modDatetime={modDatetime} />
        <p className="mt-1 text-xl leading-snug text-pixel-text-soft dark:text-pixel-text-soft-dark">
          {description}
        </p>
      </article>
    </li>
  );
}
