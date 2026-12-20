"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { altLangPath, DICT, type Lang } from "@/lib/dictionary";
import { Mark, nav } from "./ArchiveLinks";

export function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const [suffix, setSuffix] = useState("");
  useEffect(() => {
    function refresh() {
      const query = new URLSearchParams(location.search);
      const oldKey = lang === "sv" ? "kategori" : "category";
      if (query.has(oldKey)) {
        query.set(lang === "sv" ? "category" : "kategori", query.get(oldKey)!);
        query.delete(oldKey);
      }
      setSuffix((query.size ? "?" + query : "") + location.hash);
    }
    refresh();
    window.addEventListener("hashchange", refresh);
    document.addEventListener("click", afterNavigation);
    window.addEventListener("popstate", refresh);
    function afterNavigation(event: MouseEvent) {
      if ((event.target as Element).closest("a")) requestAnimationFrame(refresh);
    }
    return () => {
      window.removeEventListener("hashchange", refresh);
      document.removeEventListener("click", afterNavigation);
      window.removeEventListener("popstate", refresh);
    };
  }, [lang, path, open]);
  const t = DICT[lang].nav;
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap mast-inner">
        <Mark lang={lang} />
        <button
          ref={toggle}
          className="toggle"
          aria-controls="primary"
          aria-label={open ? t.closeMenu : t.openMenu}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav id="primary" aria-label={lang === "sv" ? "Huvudmeny" : "Main navigation"} data-open={open}>
          {nav(lang).map(({ url, label }) => (
            <Link key={url} href={url} aria-current={path === url ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="language">
          {(["sv", "en"] as const).map((l) => (
            <a
              key={l}
              href={(l === lang ? path : altLangPath(path, l)) + suffix}
              hrefLang={l}
              lang={l}
              aria-label={l === "sv" ? "Svenska" : "English"}
              aria-current={lang === l ? "true" : undefined}
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
