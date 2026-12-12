import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";
import { brandDescription, pageTitle } from "@/lib/seo";
import hero from "@/assets/installer.jpg";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["contact"].metaDescription;

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["contact"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["contact"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pacificfloorsandcoatings.ca/contact" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["contact"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.pacificfloorsandcoatings.ca/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate overflow-hidden border-b border-border">
          <img
            src={hero}
            fetchPriority="high"
            alt="Pacific Floors and Coatings installer preparing a floor"
            width={1181}
            height={1920}
            className="absolute inset-0 z-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-background/96 via-background/88 to-background/45" />
          <div itemScope itemType="https://schema.org/LocalBusiness" className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 py-16 text-pretty md:grid-cols-2">
          <meta itemProp="name" content={site.name} />
          <meta
            itemProp="openingHours"
            content={`Mo-Su ${site.businessHours.schema.opens}-${site.businessHours.schema.closes}`}
          />
          <div>
            <p className="eyebrow">Contact us</p>
            <h1 className="mt-3 text-4xl font-black">{mainSeo["contact"].heading}</h1>
            <p className="mt-5 text-muted-foreground leading-7">
              <RichText text={mainSeo["contact"].paras[0] ?? ""} />
            </p>
            <ul className="mt-8 space-y-6 text-sm">
              <li>
                <span className="eyebrow block">Phone</span>
                <a itemProp="telephone" href={site.phoneHref} className="text-base font-bold text-muted-foreground hover:text-primary transition-colors">
                  {site.phone}
                </a>
              </li>
              <li>
                <span className="eyebrow block">Email</span>
                <a itemProp="email" href={`mailto:${site.email}`} className="text-base font-bold text-muted-foreground hover:text-primary transition-colors">
                  {site.email}
                </a>
              </li>
              <li>
                <span className="eyebrow block">Address</span>
                <address itemProp="address" itemScope itemType="https://schema.org/PostalAddress" className="text-base font-bold text-muted-foreground not-italic">
                  <span itemProp="streetAddress">7304 138 Street</span>,{" "}
                  <span itemProp="addressLocality">Surrey</span>,{" "}
                  <span itemProp="addressRegion">BC</span>{" "}
                  <span itemProp="postalCode">V3W 5H2</span>,{" "}
                  <span itemProp="addressCountry">Canada</span>
                </address>
              </li>
            </ul>
          </div>
          <QuoteForm heading="Request a free quote" />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
