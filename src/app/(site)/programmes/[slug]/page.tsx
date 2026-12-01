import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProgrammeDetail } from "@/components/site/programme-detail";
import { logError, logInfo } from "@/lib/logger";
import {
  getProgrammeBySlug,
  programmes,
} from "@/lib/programmes";
import { absoluteSeo, programmeSeo } from "@/lib/seo";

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

  const seo = programmeSeo[programme.slug];
  return seo
    ? absoluteSeo(seo)
    : { title: programme.title, description: programme.cardSummary };
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params;

  try {
    const programme = getProgrammeBySlug(slug);
    if (!programme) {
      logInfo("programme-detail.notFound", { slug });
      notFound();
    }

    logInfo("programme-detail.view", {
      slug: programme.slug,
      categoryId: programme.categoryId,
    });

    return <ProgrammeDetail programme={programme} />;
  } catch (error) {
    logError("programme-detail.view", error, { slug });
    throw error;
  }
}
