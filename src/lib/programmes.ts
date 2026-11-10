/**
 * Programme names for enquiry prefills and the shared form select.
 * Keep labels aligned with the Website Revamp Brief R1 programme list.
 */

export const PROGRAMME_NOT_SURE = "Not sure yet";

export const programmeOptions = [
  PROGRAMME_NOT_SURE,
  "Playgroup",
  "6Sense Mandarin",
  "Junior Literacy Programme",
  "P1 Preparatory Programme",
  "Public Speaking (Junior Level)",
  "Public Speaking (Intermediate Level)",
  "Public Speaking (Advanced Level)",
  "Public Speaking (Young Adults)",
  "Public Speaking (Chinese)",
  "Academic Enrichment and Subject Coaching",
  "PSLE and Secondary English Oral Coaching",
  "DSA Coaching Programme (Primary)",
  "DSA Coaching Programme (Secondary)",
  "Trinity Communication Skills Examination Coaching",
  "National Youth Orator Championship Preparation",
  "FutureReady Leaders: Entrepreneurship, Innovation and Digital Marketing",
  "Marketing Minds: Branding, Content and Campaigns",
] as const;

export type ProgrammeOption = (typeof programmeOptions)[number];

export function resolveProgrammeOption(
  programme?: string | null,
): string {
  if (!programme) return PROGRAMME_NOT_SURE;

  const trimmed = programme.trim();
  if (!trimmed) return PROGRAMME_NOT_SURE;

  const exact = programmeOptions.find(
    (option) => option.toLowerCase() === trimmed.toLowerCase(),
  );

  // Preserve free-text programme context from deep links when no exact match.
  return exact ?? trimmed.slice(0, 120);
}
