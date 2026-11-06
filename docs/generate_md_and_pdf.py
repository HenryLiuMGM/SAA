"""Generate Markdown and PDF companions for the SAA-UT internal alignment plan."""

from __future__ import annotations

import logging
import sys
from pathlib import Path

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)s %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)

OUTPUT_DIR = Path(__file__).resolve().parent
PDF_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.pdf"
MD_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.md"

RED = (181 / 255, 18 / 255, 50 / 255)
CHAR = (36 / 255, 36 / 255, 36 / 255)
MUTED = (107 / 255, 114 / 255, 128 / 255)

# Markdown is authored separately; this script regenerates PDF from BLOCKS
# that mirror the MD content for a clean printable layout.

BLOCKS: list[tuple[str, str]] = [
    ("title", "SAA-UT Website Revamp"),
    ("sub", "Internal Alignment Plan — Implementation Sequence, Timeline & Open Requirements"),
    ("meta", "Project: Speech Academy Asia Upper Thomson + M & A Education"),
    ("meta", "Source brief: Website Revamp Brief R1 (04 Nov 2026) | Document date: 5 November 2026"),
    ("meta", "Purpose: Align internally before updating the client"),
    ("meta", "Staging reviews: https://stage.speechacademyasiaupperthomson.com"),
    ("h1", "1. Executive summary"),
    (
        "p",
        "We have reviewed the full website revamp brief covering sitemap, page structure, "
        "content hierarchy, programme pages, dual-brand presence (SAA-UT + M & A Education), "
        "navigation, enquiry journey, design/UX direction, seasonal pages, and SEO foundations.",
    ),
    (
        "p",
        "Recommendation: Proceed with progressive staging reviews on "
        "stage.speechacademyasiaupperthomson.com (desktop + mobile), use clearly labelled placeholders "
        "for pending About Us / founder content, manage programmes via an in-house Prisma + admin CMS, "
        "and target handover for 14–18 December 2026.",
    ),
    ("h1", "2. Brief requirements reviewed"),
    (
        "b",
        "Navigation: Home, Our Programmes, Inside Our World, Getting Started, Contact Us; "
        "Holiday Programmes only during active campaigns.",
    ),
    (
        "b",
        "Dual-brand header/footer; collaboration wording; correct provider attribution on programme pages.",
    ),
    (
        "b",
        "Our Programmes directory with five categories and individual programme detail pages (~17 records).",
    ),
    ("b", "One consistent enquiry journey with programme context in form/WhatsApp."),
    ("b", "Editorial red-and-white visual system; progressive page reviews preferred."),
    (
        "b",
        "Approval order per page: structure → copy/imagery → desktop + mobile → client approval before publishing.",
    ),
    (
        "b",
        "SEO foundations and brief redirects: /academics → /our-programmes; /admissions → /getting-started; "
        "WhatsApp menu → /contact-us.",
    ),
    (
        "p",
        "The brief does not prescribe a specific first page to build. The Inside Story and Through Our Lens "
        "retain previously issued content briefs; About Us content is still being prepared by the client.",
    ),
    ("h1", "3. Proposed implementation sequence & priorities"),
    ("b", "A Foundations (High) — red editorial system, dual-logo chrome, enquiry pattern"),
    ("b", "B In-flight pages (High) — Through Our Lens, The Inside Story"),
    ("b", "C Conversion core (High) — Contact Us, Getting Started, shared enquiry form"),
    ("b", "D Discovery core (High) — Homepage, Our Programmes directory"),
    ("b", "E Programme admin/CMS template (High) — Prisma + admin interface + first batch"),
    ("b", "F Remaining programmes (Medium–High) — full set across five categories"),
    ("b", "G About Us (Medium) — layout + labelled placeholders until final content"),
    ("b", "H Seasonal & launch (Medium) — holiday admin toggle/timed auto-off, redirects, SEO, QA"),
    ("h1", "4. Timeline"),
    ("b", "1. Client materials — 26 Oct–4 Nov — Client (complete)"),
    (
        "b",
        "2. Development + progressive reviews — 5 Nov–4 Dec — Web Dev + AA + Client "
        "(batch build + staging reviews)",
    ),
    ("b", "3. Final AA internal testing — 7–8 Dec — AA (full-site regression, not first look)"),
    (
        "b",
        "4. Final client review + feedback — 9–11 Dec — Client → Web Dev "
        "(formal close-out against accumulated approvals)",
    ),
    ("b", "5. Handover — 14–18 Dec — Web Dev → Client"),
    ("h2", "Page development dates (within Development)"),
    ("p", "Each batch: AA check → client staging review (desktop + mobile). Weekdays only."),
    ("b", "5–10 Nov — Foundations: visual system, dual-logo header/footer, nav, enquiry/WhatsApp pattern"),
    ("b", "11–16 Nov — Through Our Lens + The Inside Story"),
    ("b", "17–20 Nov — Contact Us + Getting Started + shared enquiry form"),
    ("b", "23–27 Nov — Homepage + Our Programmes directory"),
    ("b", "30 Nov – 2 Dec — Prisma/admin programme template + first category batch"),
    ("b", "3–4 Dec — Remaining programmes + About Us placeholders + redirects / seasonal admin toggle"),
    ("h1", "5. Concerns / needs approval"),
    (
        "b",
        "Staging subdomain — Client to confirm it is OK to host staging as a subdomain of "
        "speechacademyasiaupperthomson.com, at stage.speechacademyasiaupperthomson.com.",
    ),
    (
        "b",
        "Pending client content (schedule risk) — About Us / founder / team materials, imagery permissions, "
        "contact detail verification, and testimonials can delay final About Us and homepage story sections if late.",
    ),
    ("h1", "6. Client inputs still required"),
    ("b", "Final About Us copy, founder name/title/portrait, team profiles, supporting photos"),
    ("b", "M & A logo lockup rules (logo provided; confirm header/footer balance)"),
    ("b", "Contact details verification (call support, hours, public holidays, entrance photo/map pin)"),
    ("b", "Approved testimonials + image/video permissions"),
    (
        "b",
        "Confirm staging may be hosted at stage.speechacademyasiaupperthomson.com "
        "(subdomain of speechacademyasiaupperthomson.com)",
    ),
    ("h1", "7. Suggested note for client update"),
    (
        "p",
        "We will proceed page by page with progressive staging reviews at "
        "stage.speechacademyasiaupperthomson.com (desktop + mobile), similar to Through Our Lens and "
        "The Inside Story. Development runs 5 November – 4 December 2026, with AA and Client checking "
        "embedded in each staging batch. Final AA internal testing is 7–8 December, final client review "
        "and feedback 9–11 December, and handover 14–18 December 2026. Pending About Us / founder content "
        "will use clearly labelled placeholders until final materials arrive. All layouts, content and "
        "design changes will be shared for client review and approval before publishing.",
    ),
    ("meta", "End of internal alignment plan | Prepared for internal use ahead of client update | 5 November 2026"),
]


def build_pdf(path: Path) -> None:
    try:
        import fitz
    except ImportError:
        logger.exception("PyMuPDF (fitz) is not installed. Run: pip install pymupdf")
        raise

    margin = 48
    max_width = 595 - 2 * margin
    doc = fitz.open()
    page = doc.new_page(width=595, height=842)
    y = float(margin)

    def ensure_space(needed: float) -> None:
        nonlocal page, y
        if y + needed > 842 - margin:
            page = doc.new_page(width=595, height=842)
            y = float(margin)

    def wrap_and_draw(
        text: str,
        fontsize: float,
        color: tuple[float, float, float],
        gap_after: float = 6,
        indent: float = 0,
        prefix: str = "",
    ) -> None:
        nonlocal y
        full = prefix + text
        words = full.split()
        lines: list[str] = []
        current = ""
        avg = fontsize * 0.50
        max_chars = max(20, int((max_width - indent) / avg))
        for word in words:
            trial = (current + " " + word).strip()
            if len(trial) <= max_chars:
                current = trial
            else:
                if current:
                    lines.append(current)
                current = word
        if current:
            lines.append(current)

        needed = len(lines) * (fontsize + 3) + gap_after
        ensure_space(needed)
        for line in lines:
            page.insert_text(
                (margin + indent, y + fontsize),
                line,
                fontsize=fontsize,
                fontname="helv",
                color=color,
            )
            y += fontsize + 3
        y += gap_after

    for kind, text in BLOCKS:
        if kind == "title":
            wrap_and_draw(text, 18, RED, gap_after=6)
        elif kind == "sub":
            wrap_and_draw(text, 11, CHAR, gap_after=10)
        elif kind == "meta":
            wrap_and_draw(text, 9, MUTED, gap_after=4)
        elif kind == "h1":
            y += 8
            wrap_and_draw(text, 13, RED, gap_after=8)
        elif kind == "h2":
            y += 4
            wrap_and_draw(text, 11, RED, gap_after=6)
        elif kind == "b":
            wrap_and_draw(text, 10, CHAR, gap_after=4, indent=8, prefix="- ")
        elif kind == "p":
            wrap_and_draw(text, 10, CHAR, gap_after=8)
        else:
            logger.warning("Unknown block kind %r; skipping", kind)

    try:
        doc.save(path)
        page_count = doc.page_count
        logger.info("PDF saved (%s pages): %s", page_count, path)
    except Exception:
        logger.exception("Failed to save PDF to %s", path)
        raise
    finally:
        doc.close()


def main() -> int:
    if not MD_PATH.exists():
        logger.error("Markdown source missing: %s", MD_PATH)
        return 1

    logger.info("Markdown present: %s", MD_PATH)

    try:
        build_pdf(PDF_PATH)
    except Exception:
        logger.exception("Failed to write PDF")
        return 1

    print(f"MD:  {MD_PATH}")
    print(f"PDF: {PDF_PATH}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
