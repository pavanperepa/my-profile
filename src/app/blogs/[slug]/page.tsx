import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { blogPosts, getBlogPost, type BlogBlock } from "@/data/blogs";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return { title: `${post.title} · Saipavan Perepa`, description: post.summary };
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="mt-12 mb-4 text-2xl font-bold tracking-tight">{block.text}</h2>;
    case "p":
      return <p className="my-5 text-lg leading-8 text-foreground/90">{block.text}</p>;
    case "list":
      return (
        <ul className="my-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-lg leading-8 text-foreground/90">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/50" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-8 border-l-4 border-primary pl-5 text-xl font-medium italic leading-8">
          {block.text}
        </blockquote>
      );
    case "callout":
      return (
        <aside className="my-8 rounded-2xl border border-border bg-muted/50 p-5">
          <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            {block.title}
          </p>
          <p className="text-lg leading-8">{block.text}</p>
        </aside>
      );
    case "shots":
      return (
        <figure className="my-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {block.images.map((img) => (
            <div key={img.src} className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full rounded-xl border border-border shadow-sm"
              />
              {img.caption && (
                <figcaption className="text-sm text-muted-foreground">{img.caption}</figcaption>
              )}
            </div>
          ))}
        </figure>
      );
    case "todo":
      return (
        <div className="my-8 rounded-2xl border-2 border-dashed border-border p-5 text-base text-muted-foreground">
          <span className="font-semibold text-foreground">Draft note: </span>
          {block.text}
        </div>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="px-4 pt-28 pb-24">
        <article className="mx-auto max-w-2xl">
          <Link
            href="/blogs"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All blogs
          </Link>
          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <time dateTime={post.isoDate}>{post.date}</time>
              <span aria-hidden>&middot;</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="mt-3 text-4xl font-bold leading-tight tracking-tight">{post.title}</h1>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Badge key={t} variant="secondary" className="text-sm">
                  {t}
                </Badge>
              ))}
            </div>
          </header>
          <div className="mt-8">
            {post.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
