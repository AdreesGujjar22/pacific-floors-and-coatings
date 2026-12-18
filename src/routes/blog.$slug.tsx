import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs, breadcrumbSchema } from "@/components/Breadcrumbs";
import { blogPosts, getSafeBlogImageUrl, sanitizeBlogHtml } from "@/lib/blog";
import { site, SITE_URL } from "@/lib/site";
import metallic from "@/assets/metallic-epoxy.jpg";

export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const index = blogPosts.findIndex((post) => post.slug === params.slug);
    if (index === -1) throw notFound();
    return { post: blogPosts[index], previous: blogPosts[index - 1], next: blogPosts[index + 1] };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Article Not Found | Pacific Floors And Coatings" }, { name: "robots", content: "noindex" }] };
    const { post } = loaderData;
    const title = `${post.metaTitle || post.title} | Pacific Floors And Coatings`;
    const imageUrl = getSafeBlogImageUrl(post.imageUrl) ?? metallic;
    const url = `${SITE_URL}/blog/${post.slug}`;
    return {
      meta: [
        { title },
        { name: "description", content: post.metaDescription },
        { property: "og:title", content: title },
        { property: "og:description", content: post.metaDescription },
        { property: "og:image", content: imageUrl.startsWith("https://") ? imageUrl : `${SITE_URL}${imageUrl}` },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: post.metaDescription },
        { name: "twitter:image", content: imageUrl.startsWith("https://") ? imageUrl : `${SITE_URL}${imageUrl}` },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        { type: "application/ld+json", children: JSON.stringify(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Blogs", href: "/blog" }, { label: post.title, href: `/blog/${post.slug}` }])) },
        { type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.metaDescription, image: imageUrl, url, publisher: { "@type": "Organization", name: site.name, url: SITE_URL } }) },
      ],
    };
  },
  notFoundComponent: () => (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-black">Article not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-primary">View the blog →</Link>
      </main>
      <Footer />
    </>
  ),
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, previous, next } = Route.useLoaderData();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
        <Breadcrumbs crumbs={[{ label: "Home", href: "/" }, { label: "Blogs", href: "/blog" }, { label: post.title }]} />
        <article className="mt-10">
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">{post.title}</h1>
          <img src={getSafeBlogImageUrl(post.imageUrl) ?? metallic} alt={post.imageAltText || post.title} className="mt-8 max-h-[32rem] w-full rounded-xl object-cover" />
          <div className="blog-content mt-10 leading-7 text-muted-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mt-2 [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:no-underline" dangerouslySetInnerHTML={{ __html: sanitizeBlogHtml(post.contentHtml) }} />
        </article>
        {(previous || next) && (
          <nav aria-label="Article navigation" className="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
            {previous && <Link to="/blog/$slug" params={{ slug: previous.slug }} className="rounded-lg border border-border p-5 hover:border-primary"><span className="block text-xs uppercase tracking-wider text-muted-foreground">← Previous article</span><span className="mt-2 block font-bold">{previous.title}</span></Link>}
            {next && <Link to="/blog/$slug" params={{ slug: next.slug }} className="rounded-lg border border-border p-5 hover:border-primary sm:col-start-2 sm:text-right"><span className="block text-xs uppercase tracking-wider text-muted-foreground">Next article →</span><span className="mt-2 block font-bold">{next.title}</span></Link>}
          </nav>
        )}
      </main>
      <Footer />
    </>
  );
}
