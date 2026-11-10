import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import { getProgrammeFromSearchParams } from "@/lib/enquiry";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Getting Started",
  description:
    "Begin your learning journey with Speech Academy Asia Upper Thomson and M & A Education.",
};

type GettingStartedPageProps = PageProps<"/getting-started">;

const joiningSteps = [
  {
    step: "01",
    title: "Tell us about the learner",
    copy: "Share age, interests, current strengths and what you hope to develop.",
  },
  {
    step: "02",
    title: "Explore a suitable pathway",
    copy: "Discuss the programme, level and any relevant assessment or preparation goals.",
  },
  {
    step: "03",
    title: "Confirm the practical details",
    copy: "Check timetable, duration, availability, fees and current enrolment terms.",
  },
  {
    step: "04",
    title: "Begin the learning journey",
    copy: "Start with appropriate guidance and build through regular practice and feedback.",
  },
] as const;

async function GettingStartedContent({
  searchParams,
}: {
  searchParams: GettingStartedPageProps["searchParams"];
}) {
  const params = await searchParams;
  const programme = getProgrammeFromSearchParams(params);

  logInfo("getting-started.view", {
    programme: programme ?? null,
  });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <section>
          <p className="mb-4 text-sm font-medium text-primary">
            {siteConfig.brands.primary.shortName} +{" "}
            {siteConfig.brands.partner.shortName}
          </p>
          <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
            Begin Your Learning Journey
          </h1>
          <p className="mb-4 max-w-xl text-base leading-[1.65] text-muted-foreground">
            Our team at Speech Academy Asia Upper Thomson and M & A Education
            can help you explore the available options.
          </p>
          <p className="mb-10 text-sm text-muted-foreground">
            {siteConfig.collaboration}
          </p>

          <h2 className="mb-6 font-heading text-[32px] font-semibold leading-[1.15] tracking-[-0.04em] text-foreground max-sm:text-[28px]">
            Joining our academy
          </h2>
          <p className="mb-8 max-w-xl text-base leading-[1.65] text-muted-foreground">
            A conversation about your goals helps identify a suitable starting
            point.
          </p>

          <ol className="space-y-0">
            {joiningSteps.map((item, index) => (
              <li
                key={item.step}
                className={
                  index < joiningSteps.length - 1
                    ? "border-b border-[#f3d6da] pb-6 mb-6"
                    : ""
                }
              >
                <div className="flex gap-4">
                  <span
                    className="font-heading text-[28px] font-semibold leading-none text-primary"
                    aria-hidden
                  >
                    {item.step}
                  </span>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.copy}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              render={<Link href="/our-programmes" />}
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              Explore Our Programmes
            </Button>
          </div>
        </section>

        <section className="editorial-edge rounded-xl border border-border bg-blush p-4 sm:p-6">
          <EnquiryForm
            key={`getting-started-${programme ?? "general"}`}
            source="getting-started"
            programme={programme}
            title="Speak With Our Team"
            description="Share a little about the learner and your goals. Our team will help you explore a suitable programme. A child’s full name is not required for an initial enquiry."
          />
        </section>
      </div>
    </div>
  );
}

function GettingStartedFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="text-sm text-muted-foreground">Loading getting started…</p>
    </div>
  );
}

export default function GettingStartedPage(props: GettingStartedPageProps) {
  return (
    <Suspense fallback={<GettingStartedFallback />}>
      <GettingStartedContent searchParams={props.searchParams} />
    </Suspense>
  );
}
