import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images.generated";
import type { ServicePageContent } from "@/lib/service-pages";
import { contacts, site } from "@/lib/site";
import { CheckIcon } from "./icons";
import { Reveal } from "./ui/Reveal";

type Props = {
  page: ServicePageContent;
  items: readonly { term: string; text: string }[];
  tag: string;
};

export function ServiceDetail({ page, items, tag }: Props) {
  return (
    <main className="svc-page" id="inhalt">
      <section className="svc-hero">
        <div className="shell">
          <nav className="crumbs" aria-label="Brotkrumen">
            <Link href="/">Start</Link>
            <span aria-hidden>/</span>
            <Link href="/#leistungen">Leistungen</Link>
            <span aria-hidden>/</span>
            <span>{page.h1.split(" in ")[0]}</span>
          </nav>

          <Reveal>
            <span className="eyebrow">{tag}</span>
            <h1>{page.h1}</h1>
            <p className="svc-hero-lead">{page.lead}</p>
            <div className="svc-hero-actions">
              <Link href="/#kontakt" className="btn btn-gold">
                {page.cta.button}
              </Link>
              <a href={`tel:${contacts.phoneHref}`} className="btn btn-ghost">
                {contacts.phoneLabel}
              </a>
            </div>
            <p className="svc-hero-note">
              {site.cities.slice(0, 4).join(" · ")} · {contacts.hoursShort}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section svc-intro">
        <div className="shell svc-intro-grid">
          <Reveal className="svc-intro-copy">
            {page.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            <ul className="svc-checklist">
              {items.map((item) => (
                <li key={item.term}>
                  <CheckIcon />
                  <span>
                    <b>{item.term}</b> — {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="svc-gallery">
            {page.gallery.map((shot, index) => {
              const photo = images[shot.image];
              return (
                <figure key={shot.image} data-featured={index === 0 ? "true" : undefined}>
                  <Image
                    src={photo.src}
                    alt={shot.alt}
                    width={photo.width}
                    height={photo.height}
                    placeholder="blur"
                    blurDataURL={photo.blurDataURL}
                    sizes={index === 0 ? "(max-width: 900px) 100vw, 55vw" : "(max-width: 900px) 50vw, 27vw"}
                    priority={index === 0}
                  />
                </figure>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="section svc-sections">
        <div className="shell">
          <div className="svc-section-list">
            {page.sections.map((section) => (
              <Reveal as="article" key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-faq" id="faq">
        <div className="shell">
          <Reveal className="sec-head">
            <span className="eyebrow">Fragen zur Leistung</span>
            <h2>Kurz beantwortet</h2>
          </Reveal>
          <div className="svc-faq-list">
            {page.faq.map((item) => (
              <Reveal key={item.q}>
                <details className="svc-faq-item">
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section svc-cta">
        <div className="shell">
          <Reveal className="svc-cta-card">
            <div>
              <h2>{page.cta.title}</h2>
              <p>{page.cta.text}</p>
            </div>
            <div className="svc-hero-actions">
              <Link href="/#kontakt" className="btn btn-gold">
                {page.cta.button}
              </Link>
              <a href={`tel:${contacts.phoneHref}`} className="btn btn-ghost">
                Anrufen
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
