import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Badge } from "@/components/ui/badge";
import { blogPosts } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Blogs · Saipavan Perepa",
  description: "Fun work, half-formed thoughts and things I poked at just to see what would happen.",
};

export default function BlogsPage() {
  const posts = [...blogPosts].sort(
    (a, b) => new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()
  );

  return (
    <>
      <Navbar />
      <main className="px-4 pt-32 pb-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight">Blogs</h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Fun work, half-formed thoughts and things I poked at just to see what would happen.
          </p>

          <div className="mt-12 space-y-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group block rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted/50"
              >
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <time dateTime={post.isoDate}>{post.date}</time>
                  <span aria-hidden>&middot;</span>
                  <span>{post.readingTime}</span>
                </div>
                <h2 className="mt-2 text-2xl font-semibold leading-snug tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-3 text-base leading-7 text-muted-foreground">{post.summary}</p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((t) => (
                      <Badge key={t} variant="secondary" className="text-sm">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-medium">
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
