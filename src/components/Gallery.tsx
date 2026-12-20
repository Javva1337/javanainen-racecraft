import Link from "next/link";
import Image from "next/image";
import type { Lang } from "@/lib/dictionary";
import { MEDIA_ITEMS } from "@/lib/media";
import { Arrow, href } from "./ArchiveLinks";
export function Gallery({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  return (
    <div className="wrap inner section">
      <p className="eyebrow ruled">Media</p>
      <h1 className="display">{sv ? "Bildarkiv" : "Photo gallery"}</h1>
      <p>
        {sv
          ? "Bilder från banan och depån. För redaktionell användning finns ett separat urval på pressidan."
          : "Photographs from the track and paddock. For editorial use, see the separate selection on the press page."}
      </p>
      <Link href={href("/press#bilder-heading", lang)} className="line-link">
        {sv ? "Till pressbilderna" : "Go to press photos"}
        <Arrow />
      </Link>
      <div className="gallery">
        {MEDIA_ITEMS.map((item) => (
          <figure key={item.src}>
            <Image
              src={item.src}
              alt={item.alt[lang]}
              width={item.width}
              height={item.height}
              sizes="(max-width:700px) 90vw,44vw"
            />
            <figcaption>{item.caption[lang]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
