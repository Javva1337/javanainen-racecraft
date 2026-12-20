"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Lang } from "@/lib/dictionary";
import { portraits } from "@/lib/ben-home";
import { Arrow, href } from "../ArchiveLinks";

export function BenHero({ lang }: { lang: Lang }) {
  const sv = lang === "sv";
  const [index, show] = useState(0);
  const photo = portraits[index];
  return (
    <section className="hero" aria-labelledby="name">
      <div className="exposure" data-slide={index}>
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt[lang]}
          fill
          sizes="(max-width: 700px) 190vw, 90vw"
          priority={index === 0}
        />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="flag" aria-hidden="true" />
            {sv ? "Svensk hyrkartförare" : "Swedish rental kart driver"}
          </p>
          <h1 className="display" id="name">
            Rickard <span>Javanainen</span>
          </h1>
          <p className="intro">
            {sv
              ? "Jag vann finalracet i Italien 2016. När hela VM‑veckan räknades ihop hade jag tagit brons."
              : "I won the final race in Italy in 2016. When the points from the whole week were added up, I’d won bronze."}
          </p>
          <div className="actions">
            <a className="action primary" href="#bronset">
              {sv ? "Läs om finalen" : "Read about the final"}
              <Arrow turn={90} />
            </a>
            <Link className="action" href={href("/karriar#facit", lang)}>
              {sv ? "Alla resultat" : "All results"}
              <Arrow />
            </Link>
          </div>
        </div>
        <div className="camera">
          <span aria-live="polite">{photo.caption[lang].split(" · ")[1]}</span>
          <div className="frames" aria-hidden="true">
            {portraits.map((p, i) => (
              <i key={p.src} className={index === i ? "lit" : ""} />
            ))}
          </div>
          <button
            aria-label={sv ? "Föregående bild" : "Previous photo"}
            onClick={() => show((index + portraits.length - 1) % portraits.length)}
          >
            <Arrow turn={180} />
          </button>
          <button
            aria-label={sv ? "Nästa bild" : "Next photo"}
            onClick={() => show((index + 1) % portraits.length)}
          >
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  );
}
