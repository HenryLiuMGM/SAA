import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/editorial/page-transition";
import { JsonLd } from "@/components/site/json-ld";
import { ProgrammeDetail } from "@/components/site/programme-detail";
import { logInfo } from "@/lib/logger";
import {
  getProgrammeBySlug,
  programmes,
} from "@/lib/programmes";
import { pageMetadata, programmeSeo } from "@/lib/seo";
import { courseJsonLd, programmeBreadcrumbJsonLd } from "@/lib/structured-data";

type ProgrammePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return programmes.map((programme) => ({ slug: programme.slug }));
}

export async function generateMetadata({
  params,
}: ProgrammePageProps): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgrammeBySlug(slug);

  if (!programme) {
    return {
      title: "Programme not found",
    };
  }

  return pageMetadata(
    programmeSeo[programme.slug] ?? {
      title: programme.title,
      description: programme.cardSummary,
    },
    `/programmes/${programme.slug}`,
  );
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params;

  const programme = getProgrammeBySlug(slug);
  if (!programme) {
    logInfo("programme-detail.notFound", { slug });
    notFound();
  }

  logInfo("programme-detail.view", {
    slug: programme.slug,
    categoryId: programme.categoryId,
  });

  return (
    <>
      <JsonLd data={courseJsonLd(programme)} />
      <JsonLd data={programmeBreadcrumbJsonLd(programme)} />
      <PageTransition>
        <ProgrammeDetail programme={programme} />
      </PageTransition>
    </>
  );
}
