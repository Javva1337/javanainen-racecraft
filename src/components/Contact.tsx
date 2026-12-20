import { ContactForm } from "./ContactForm";
import type { Lang } from "@/lib/dictionary";
import { CONTACT_EMAIL } from "@/lib/site";
export function Contact({ lang, topic }: { lang: Lang; topic?: string }) {
  const sv = lang === "sv";
  const partnership = topic === "partners";
  return (
    <section className="wrap section pair inner contact">
      <div>
        <p className="eyebrow ruled">Rickard Javanainen</p>
        <h1 className="display">{sv ? "Kontakt" : "Contact"}</h1>
        <p>
          {partnership
            ? sv
              ? "Jag tar ett viloår 2027 och söker inga sponsorer. Frågor om samarbetet i Vandel går bra att skicka här."
              : "I’m taking 2027 off and won’t be seeking sponsors. You’re welcome to ask about the partnership in Vandel."
            : sv
              ? "Undrar du något om ett race eller vill du göra en intervju? Skriv här eller mejla mig direkt."
              : "Have a question about a race or want to arrange an interview? Write here or email me directly."}
        </p>
        <a className="inline-link" href={"mailto:" + CONTACT_EMAIL}>
          {CONTACT_EMAIL}
        </a>
      </div>
      <ContactForm key={String(partnership)} lang={lang} partnership={partnership} />
    </section>
  );
}
