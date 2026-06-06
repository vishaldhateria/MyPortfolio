import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      {/* Hero */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          AI Content for Builders
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Curated articles, playbooks, prompts, and templates for developers
          building with AI.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/articles"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Browse Articles
          </Link>
          <Link
            href="/prompts"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Prompt Library
          </Link>
        </div>
      </section>

      {/* Featured sections will be populated in Phase 3 */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Latest Articles</h2>
        <p className="text-muted-foreground">Content coming soon.</p>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Featured Playbooks</h2>
        <p className="text-muted-foreground">Content coming soon.</p>
      </section>

      {/* CTA */}
      <section className="text-center py-16 border-t border-border/40">
        <h2 className="text-3xl font-bold mb-4">Have a project in mind?</h2>
        <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
          Let us know how we can help with your AI initiatives.
        </p>
        <Link
          href="/contact"
          className={cn(buttonVariants({ size: "lg" }))}
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
}