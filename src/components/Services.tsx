import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/site";
import { images } from "@/lib/images.generated";
import { serviceNavLabels } from "@/lib/service-pages";
import { ArrowIcon, CheckIcon } from "./icons";
import { DeliveryCalculator } from "./DeliveryCalculator";
import { Reveal } from "./ui/Reveal";

export function Services() {
  return (
    <section className="section" id="leistungen">
      <div className="shell">
        <Reveal className="sec-head">
          <span className="eyebrow">Unsere Kernkompetenzen</span>
          <h2>
            Vier Bereiche.
            <br />
            Ein Ansprechpartner.
          </h2>
          <p>
            Sie müssen sich um nichts kümmern: Wir planen, koordinieren und führen aus — vom ersten
            Anruf bis zur besenreinen Übergabe.
          </p>
        </Reveal>

        <div className="services">
          {services.map((service) => {
            const photo = images[service.image];
            const href = `/leistungen/${service.id}/`;
            return (
              <Reveal as="article" className="svc" key={service.id}>
                <div className="svc-body">
                  <span className="svc-num">
                    {service.number} — {service.kicker}
                  </span>
                  <h3>
                    <Link href={href}>{service.title}</Link>
                  </h3>
                  <p>{service.lead}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item.term}>
                        <CheckIcon />
                        <span>
                          <b>{item.term}</b> — {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {service.id === "umzug" && <DeliveryCalculator />}
                  <Link href={href} className="svc-more">
                    Mehr zu {serviceNavLabels[service.id]}
                    <ArrowIcon />
                  </Link>
                </div>
                <div className="svc-media">
                  <span className="tag">{service.tag}</span>
                  <Link href={href} tabIndex={-1} aria-hidden>
                    <Image
                      src={photo.src}
                      alt={service.alt}
                      width={photo.width}
                      height={photo.height}
                      placeholder="blur"
                      blurDataURL={photo.blurDataURL}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                    />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
