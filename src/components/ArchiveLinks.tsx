import Link from "next/link";
import { altLangPath, type Lang } from "@/lib/dictionary";
export function href(path: string, lang: Lang) {
  const [base, hash] = path.split("#");
  return (lang === "sv" ? base : altLangPath(base, "en")) + (hash ? "#" + hash : "");
}
export function nav(lang: Lang) {
  const sv = lang === "sv";
  return [
    ["/", sv ? "Hem" : "Home"],
    ["/karriar", sv ? "Karriär" : "Career"],
    ["/nyheter", sv ? "Rapporter" : "Reports"],
    ["/om", sv ? "Om mig" : "About"],
    ["/partners", "Partners"],
    ["/press", "Press"],
    ["/kontakt", sv ? "Kontakt" : "Contact"],
    ["/vm-2026", sv ? "VM 2026" : "Worlds 2026"],
    ["/media", "Media"],
  ].map(([path, label]) => ({ url: href(path, lang), label }));
}
export function Mark({ lang }: { lang: Lang }) {
  return (
    <Link
      className="mark"
      aria-label={lang === "sv" ? "Rickard Javanainen, startsida" : "Rickard Javanainen, home"}
      href={href("/", lang)}
    >
      <svg viewBox="0 0 84 44" width="70" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M12 2H46L52 9L48 23L39 28L46 42H30L22 24L17 42H2L9.5 15H24L22.5 20H34L36 13H9Z"
        />
        <path d="M55 2H83L74 35L65 42H49L43 31H59L64 13H53L55 7Z" />
      </svg>
    </Link>
  );
}
export function Arrow({ turn = 0 }: { turn?: number }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      style={{ transform: `rotate(${turn}deg)` }}
    >
      <path d="M2 12H21M13 4l8 8-8 8" />
    </svg>
  );
}
