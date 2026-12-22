import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionPage } from "@/components/editorial/edition-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { pageMetadata, SITE_NAME } from "@/lib/seo";
import { editionHref, getEdition, newsletterEditions } from "@/lib/the-inside-story";

type EditionRouteProps = {
  params: Promise<{ edition: string }>;
};

export function generateStaticParams() {
  return newsletterEditions.map((item) => ({ edition: item.id }));
}

export async function generateMetadata({ params }: EditionRouteProps): Promise<Metadata> {
  const edition = getEdition((await params).edition);
  if (!edition) return { title: "Edition not found" };

  return {
    ...pageMetadata(
      { title: `${edition.title} | ${SITE_NAME}`, description: edition.excerpt },
      editionHref(edition),
    ),
    // These are short summaries: remove this (and add the editions to
    // sitemap.ts) once the client sends the full newsletters.
    robots: { index: false, follow: true },
  };
}

export default async function Page({ params }: EditionRouteProps) {
  const { edition: id } = await params;
  const edition = getEdition(id);
  if (!edition) {
    logInfo("edition.notFound", { id });
    notFound();
  }

  logInfo("edition.view", { id: edition.id });

  return (
    <PageTransition>
      <EditionPage edition={edition} />
    </PageTransition>
  );
}
