import { NotFoundContent } from "@/components/site/not-found-content";

export default function ProgrammeNotFound() {
  return (
    <NotFoundContent
      eyebrow="Programme not found"
      title="That programme page isn’t available."
      description="It may have been renamed or retired. Browse our current programmes, or ask our team which one suits your child."
    />
  );
}
