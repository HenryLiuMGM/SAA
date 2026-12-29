import Link from "next/link";
import { getProgrammeBySlug } from "@/lib/programmes";

const levels = [
  { name: "Junior", slug: "public-speaking-english-junior" },
  { name: "Intermediate", slug: "public-speaking-english-intermediate" },
  { name: "Advanced", slug: "public-speaking-english-advanced" },
].flatMap(({ name, slug }) => {
  const programme = getProgrammeBySlug(slug);
  return programme ? [{ name, programme }] : [];
});

/** The three English public speaking levels for ages 6 to 16, each linked to its page. */
export function PublicSpeakingLevels() {
  return (
    <ul className="border-t border-ink/12">
      {levels.map(({ name, programme }) => (
        <li key={programme.slug} className="border-b border-ink/12">
          <Link
            href={`/programmes/${programme.slug}`}
            className="group grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[180px_1fr]"
          >
            <div>
              <h3 className="font-display text-[1.65rem] leading-[1.15] text-ink transition-colors duration-300 group-hover:text-brand">
                {name}
              </h3>
              <p className="mt-1 text-[15px] text-ink-soft">{programme.suitableFor}</p>
            </div>
            <div>
              <p className="text-[16px] leading-relaxed text-ink-soft">{programme.cardSummary}</p>
              <p className="mt-2 text-[15px] font-semibold text-brand underline-offset-4 group-hover:underline">
                See the {name} programme
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
