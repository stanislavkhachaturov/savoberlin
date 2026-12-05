import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FloatingActions } from "@/components/FloatingActions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ServiceDetail } from "@/components/ServiceDetail";
import { getServiceCard, getServicePage, servicePages, servicePageUrl } from "@/lib/service-pages";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getServicePage(slug);
  if (!page) return {};

  const url = servicePageUrl(slug);

  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: {
      canonical: page.path,
      languages: { "de-DE": page.path },
    },
    openGraph: {
      type: "website",
      locale: "de_DE",
      url,
      siteName: site.name,
      title: `${page.title} — ${site.name}`,
      description: page.description,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} — ${site.name}`,
      description: page.description,
      images: ["/og.jpg"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

function buildServiceJsonLd(slug: string) {
  const page = getServicePage(slug);
  const card = getServiceCard(slug);
  if (!page || !card) return null;

  const url = servicePageUrl(slug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Start", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Leistungen", item: `${site.url}/#leistungen` },
          { "@type": "ListItem", position: 3, name: page.h1, item: url },
        ],
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: card.title,
        description: page.description,
        url,
        provider: { "@id": `${site.url}/#organization` },
        areaServed: site.cities.map((city) => ({
          "@type": "City",
          name: city,
        })),
        serviceType: card.title,
        image: page.gallery.map((shot) => `${site.url}/images/${shot.image}.webp`),
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const page = getServicePage(slug);
  const card = getServiceCard(slug);
  if (!page || !card) notFound();

  const jsonLd = buildServiceJsonLd(slug);

  return (
    <>
      <Header />
      <ServiceDetail page={page} items={card.items} tag={card.tag} />
      <Footer />
      <FloatingActions />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </>
  );
}
