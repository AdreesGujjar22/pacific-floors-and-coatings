import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { QuoteForm } from "@/components/QuoteForm";
import { brandDescription, pageTitle } from "@/lib/seo";
import { reviews } from "@/lib/reviews";
import metallic from "@/assets/metallic-epoxy.jpg";
import { PageHero } from "@/components/PageHero";
import { mainSeo } from "@/lib/seo-pages";
import { RichText } from "@/components/RichText";

const PAGE_DESCRIPTION = mainSeo["reviews"].metaDescription;

export const Route = createFileRoute("/reviews")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: mainSeo["reviews"].metaTitle },
      {
        name: "description",
        content:
          PAGE_DESCRIPTION,
      },
      { property: "og:title", content: mainSeo["reviews"].metaTitle },
      {
        property: "og:description",
        content: PAGE_DESCRIPTION,
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.pacificfloorsandcoatings.ca/reviews" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: mainSeo["reviews"].metaTitle },
      {
        name: "twitter:description",
        content: PAGE_DESCRIPTION,
      },
    ],
    links: [{ rel: "canonical", href: "https://www.pacificfloorsandcoatings.ca/reviews" }],
  }),
  errorComponent: ({ error }) => (
    <main className="mx-auto max-w-3xl px-4 py-24 text-center" role="alert">
      {error.message}
    </main>
  ),
  notFoundComponent: () => <main className="px-4 py-24 text-center">No reviews found.</main>,
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <Header />
      <main>
        <PageHero
          image={metallic}
          imageWidth={800}
          imageHeight={1200}
          imageAlt="Metallic epoxy flooring project"
          eyebrow="Real results, real feedback"
          title="Epoxy Flooring Reviews in Surrey, BC"
          description={<>{mainSeo["reviews"].paras.map((para) => (<span key={para} className="block [&:not(:first-child)]:mt-4"><RichText text={para} /></span>))}</>}
        />

        <section className="mx-auto grid max-w-6xl gap-5 px-4 pb-16 pt-14 md:grid-cols-2 text-pretty">
          {reviews.map((r) => (
            <figure key={`${r.name}-${r.relativeTime}`} className="panel border-l-2 border-l-primary p-6 shadow-sm">
              <div className="text-primary text-xs tracking-tighter">{"★".repeat(Math.round(r.rating))}</div>
              <blockquote className="mt-3 text-sm text-muted-foreground leading-6 italic">"{r.text}"</blockquote>
              <figcaption className="mt-4 flex items-center gap-3 text-sm font-semibold">
                <span>
                  {r.name}
                  <span className="block text-xs font-normal text-muted-foreground">
                    {r.location} · {r.relativeTime}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 pb-20 md:grid-cols-2 text-pretty">
          <h2 className="text-3xl font-black">Your floors could be next.</h2>
          <QuoteForm heading="Get your free quote" />
        </section>
      </main>
      <Footer />
    </>
  );
}
