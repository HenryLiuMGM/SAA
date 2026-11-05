"""Generate Markdown and cleaned PDF companions for the alignment plan."""

from __future__ import annotations

import logging
from pathlib import Path

import fitz

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger(__name__)

OUTPUT_DIR = Path(__file__).resolve().parent
PDF_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.pdf"
MD_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.md"

RED = (181 / 255, 18 / 255, 50 / 255)
CHAR = (36 / 255, 36 / 255, 36 / 255)
MUTED = (107 / 255, 114 / 255, 128 / 255)

MARKDOWN = r"""# SAA-UT Website Revamp
## Internal Alignment Plan — Implementation Sequence, Timeline & Open Requirements

**Project:** Speech Academy Asia Upper Thomson + M & A Education  
**Source brief:** Website Revamp Brief R1 (04 Nov 2026)  
**Document date:** 5 November 2026  
**Purpose:** Align internally before updating the client

---

## 1. Executive summary

We have reviewed the full website revamp brief covering sitemap, page structure, content hierarchy, programme pages, dual-brand presence (SAA-UT + M & A Education), navigation, enquiry journey, design/UX direction, seasonal pages, and SEO foundations.

**Recommendation:** Proceed with progressive, page-by-page staging reviews (desktop + mobile), continue existing in-progress pages, use clearly labelled placeholders for pending About Us / founder content, and deliver against the first proposed timeline with handover targeted for **14–18 December 2026**.

---

## 2. Brief requirements reviewed

- Sitemap and navigation: Home, Our Programmes, Inside Our World, Getting Started, Contact Us; Holiday Programmes only during active campaigns
- Dual-brand presence in header/footer; collaboration wording on key pages; correct provider attribution on programme pages
- Our Programmes as central directory with five category cards and individual programme detail pages (~17 records)
- One consistent enquiry journey with programme context carried into form/WhatsApp; trial language only where confirmed
- Editorial red-and-white visual system; restrained motion; progressive page reviews preferred
- SEO foundations, redirects (`/academics` → `/our-programmes`, `/admissions` → `/getting-started`), and launch checklist

---

## 3. Proposed implementation sequence & priorities

Approval order for each page/section (per brief): **structure → copy/imagery → desktop + mobile design → client approval before publishing**.

| Phase | Priority | Deliverables | Rationale |
|------|----------|--------------|-----------|
| A – Foundations | High | Shared visual system; dual-logo header/footer; enquiry/WhatsApp pattern; background treatment | Unlocks consistent progressive reviews |
| B – In-flight pages | High | Complete/polish Through Our Lens and The Inside Story under Inside Our World | Continue current progress; matches progressive review preference |
| C – Conversion core | High | Contact Us (`/contact-us`); Getting Started (`/getting-started`); shared enquiry form | Enables consistent lead journey early |
| D – Discovery core | High | Homepage; Our Programmes directory (`/our-programmes`) | Central navigation and programme discovery |
| E – Programme template | High | Reusable CMS programme template + first programme batch | Template first, then scale to ~17 records |
| F – Remaining programmes | Medium–High | Full programme set across five categories | Populate directory with complete detail pages |
| G – About Us | Medium | About Us layout with labelled placeholders until final copy/assets arrive | Structure can proceed; content is client-dependent |
| H – Seasonal & launch | Medium | Holiday campaign handling; redirects; SEO/meta; tracking; QA | Required before go-live; campaign items are time-sensitive |

### 3.1 Suggested staging review batches

1. Global chrome (header/footer/nav) + Contact Us / Getting Started
2. Homepage + Our Programmes directory
3. Programme template + first category batch
4. Remaining programme pages
5. About Us (once content ready) + SEO/redirects/seasonal closure plan

---

## 4. Realistic timeline (with dates)

The realistic build plan **fits** the first proposed project timeline. Handover remains targeted for **14–18 December 2026**. Progressive staging reviews should occur during Phase 3, not only in Phase 5.

### 4.1 First proposed timeline (baseline)

| Phase | Dates | Working days | Lead |
|------|-------|-------------:|------|
| Phase 1: Client materials and finalized requirements | 26 October – 4 November 2026 | 8 | Client |
| Phase 2: Page list | 5 – 11 November 2026 | 4 | Web Dev |
| Phase 3: Prototype | 12 – 27 November 2026 | 12 | Web Dev |
| Phase 4: Internal testing | 30 November – 4 December 2026 | 5 | AA |
| Phase 5: Client review and feedback integration | 7 – 11 December 2026 | 5 | Client, then Web Dev |
| Phase 6: Handover | 14 – 18 December 2026 | 5 | Web Dev, then Client |

### 4.2 Realistic delivery plan mapped to dates

| Phase / window | Dates | WD | Realistic deliverables |
|----------------|-------|---:|------------------------|
| Phase 1 – Client materials | 26 Oct – 4 Nov 2026 | 8 | Complete. Brief received. Proceed with available content + labelled placeholders. |
| Phase 2 – Page list | 5 – 11 Nov 2026 | 4 | Final sitemap/URL plan; page priorities; dual-brand rules; redirect map; content/asset gap list. |
| Phase 3a – Foundations + in-flight | 12 – 14 Nov 2026 | 3 | Shared visual system; dual-logo header/footer; finish Through Our Lens / The Inside Story for staging. |
| Phase 3b – Conversion core | 17 – 19 Nov 2026 | 3 | Contact Us + Getting Started + shared enquiry/WhatsApp journey (desktop + mobile). |
| Phase 3c – Discovery core | 20 – 21 Nov 2026 | 2 | Homepage + Our Programmes directory on staging. |
| Phase 3d – Programme build | 24 – 27 Nov 2026 | 4 | Programme template + first batch + remaining pages as capacity allows; About Us placeholders OK. |
| Phase 4 – Internal testing | 30 Nov – 4 Dec 2026 | 5 | Cross-device QA; forms; links; redirects; SEO basics; tracking checklist. |
| Phase 5 – Client review + feedback | 7 – 11 Dec 2026 | 5 | Formal review round + feedback integration (supplementing progressive Phase 3 reviews). |
| Phase 6 – Handover | 14 – 18 Dec 2026 | 5 | Final fixes, launch readiness, handover. |

### 4.3 Fit assessment

- **Fits:** Foundations, dual-brand chrome, Contact/Getting Started, Homepage, Our Programmes, programme template, progressive staging reviews, SEO/redirect prep, mid-December handover.
- **At risk if delayed:** All ~17 programme detail pages fully populated and final About Us (founder message, team, approved photos) if client content/approvals arrive late.
- **To stay on track:** Lock page list in Phase 2 this week; start progressive staging reviews from 12 Nov; keep About Us placeholders; do not wait for one big end-of-build review.

---

## 5. Concerns, technical dependencies & early flags

Do not proceed with major deviations without client approval.

1. **CMS programme template** — Confirm live CMS field model before bulk build of ~17 records (Chinese Public Speaking = one page with two levels; DSA Primary/Secondary separate).
2. **Dual-brand attribution** — Shared branding must not imply joint delivery of every course. Each programme page needs a confirmed provider/collaboration line before publish.
3. **Enquiry journey** — One consistent form + WhatsApp with programme context. Confirm lead destination and whether a response SLA can be published.
4. **URL / redirect plan** — Approve permanent redirects: `/academics` → `/our-programmes`; `/admissions` → `/getting-started`; WhatsApp menu → `/contact-us`.
5. **Holiday Programmes** — Campaign pages/banners must match latest operational schedule; expired campaigns need deliberate closure URL strategy (recommended evergreen `/holiday-programmes` holding page).
6. **Design exploration** — Brief suggests three hero treatments; lock one shared system early to avoid rework.
7. **Accessibility / motion** — No auto-rotating heroes or arrival pop-ups; respect reduced-motion; maintain contrast and touch targets.
8. **Fees / trial language** — Use "Contact us for current fees and availability"; reserve trial/assessment wording only where confirmed.

---

## 6. Missing requirements & client inputs needed

### 6.1 Can proceed with clearly labelled placeholders

- About Us final copy
- Founder's message (approved name + exact title + portrait)
- Meet the team profiles / partner educator approvals
- Supporting About Us photography

### 6.2 Still required / to confirm

- Final approved M & A Education logo usage (clear space; size balance with SAA-UT). Logo provided; confirm header/footer lockups
- Collaboration wording sign-off (default: "Speech Academy Asia Upper Thomson, in collaboration with M & A Education.")
- Per-programme delivery attribution (SAA-UT / M & A / shared)
- Confirmed 2027 launch labels and which programmes are live vs "Launching January 2027"
- Contact details verification: phone/WhatsApp call support, email, opening hours, public-holiday hours, map pin/entrance photo
- Approved testimonials (wording, attribution, permissions) before homepage use
- Image/video permissions for classroom, events, and children's content; preferred hero photography
- Enquiry ownership + whether any response-time promise may be shown
- Holiday campaign latest schedule (if still active) or confirmation to close/archive
- Confirmation of redirects and homepage/programme SEO title/description drafts

---

## 7. Immediate next steps

1. Continue progressing Through Our Lens and The Inside Story; share next staging updates for desktop + mobile review.
2. Align internally on this sequence and dated timeline.
3. Share a short client-facing version covering sequence, progressive review cadence, placeholders, and open confirmation list.
4. Begin shared visual system + Contact / Getting Started once Phase 2 page list is approved.

---

## 8. Suggested note for client update

The realistic build plan fits the first proposed timeline, with handover still targeted for **14–18 December 2026**. We will use **5–11 Nov** for the page list/URL plan, **12–27 Nov** for progressive prototype delivery on staging (desktop + mobile), **30 Nov–4 Dec** for internal testing, **7–11 Dec** for formal client review/feedback, and **14–18 Dec** for handover. To stay on schedule, progressive page reviews should happen during Phase 3 (not only in Phase 5), and pending About Us / founder content should proceed with clearly labelled placeholders until final materials arrive. All layouts, content and design changes will be shared for client review and approval before publishing.

---

*End of internal alignment plan | Prepared for internal use ahead of client update | 5 November 2026*
"""

BLOCKS = [
    ("title", "SAA-UT Website Revamp"),
    ("sub", "Internal Alignment Plan - Implementation Sequence, Timeline & Open Requirements"),
    ("meta", "Project: Speech Academy Asia Upper Thomson + M & A Education"),
    ("meta", "Source brief: Website Revamp Brief R1 (04 Nov 2026) | Document date: 5 November 2026"),
    ("meta", "Purpose: Align internally before updating the client"),
    ("h1", "1. Executive summary"),
    (
        "p",
        "We have reviewed the full website revamp brief covering sitemap, page structure, content hierarchy, "
        "programme pages, dual-brand presence (SAA-UT + M & A Education), navigation, enquiry journey, "
        "design/UX direction, seasonal pages, and SEO foundations.",
    ),
    (
        "p",
        "Recommendation: Proceed with progressive staging reviews (desktop + mobile), continue existing "
        "in-progress pages, use clearly labelled placeholders for pending About Us / founder content, and "
        "deliver against the first proposed timeline with handover targeted for 14-18 December 2026.",
    ),
    ("h1", "2. Brief requirements reviewed"),
    ("b", "Navigation: Home, Our Programmes, Inside Our World, Getting Started, Contact Us; Holiday Programmes only during campaigns."),
    ("b", "Dual-brand header/footer; collaboration wording; correct provider attribution on programme pages."),
    ("b", "Our Programmes directory with five categories and individual programme detail pages (~17 records)."),
    ("b", "One consistent enquiry journey with programme context in form/WhatsApp."),
    ("b", "Editorial red-and-white visual system; progressive page reviews preferred."),
    ("b", "SEO foundations and redirects: /academics to /our-programmes; /admissions to /getting-started."),
    ("h1", "3. Proposed implementation sequence"),
    ("b", "A Foundations (High) - visual system, dual-logo chrome, enquiry pattern"),
    ("b", "B In-flight pages (High) - Through Our Lens, The Inside Story"),
    ("b", "C Conversion core (High) - Contact Us, Getting Started, shared enquiry form"),
    ("b", "D Discovery core (High) - Homepage, Our Programmes directory"),
    ("b", "E Programme template (High) - reusable CMS template + first batch"),
    ("b", "F Remaining programmes (Medium-High) - full set across five categories"),
    ("b", "G About Us (Medium) - layout + labelled placeholders until final content"),
    ("b", "H Seasonal & launch (Medium) - holiday handling, redirects, SEO, QA"),
    ("h2", "Staging review batches"),
    ("b", "1) Global chrome + Contact Us / Getting Started"),
    ("b", "2) Homepage + Our Programmes directory"),
    ("b", "3) Programme template + first category batch"),
    ("b", "4) Remaining programme pages"),
    ("b", "5) About Us + SEO/redirects/seasonal closure plan"),
    ("h1", "4. Realistic timeline (with dates)"),
    (
        "p",
        "The realistic build plan fits the first proposed timeline. Handover target: 14-18 December 2026. "
        "Progressive staging reviews should occur during Phase 3, not only Phase 5.",
    ),
    ("h2", "4.1 First proposed timeline"),
    ("b", "Phase 1 Client materials - 26 Oct-4 Nov 2026 (8 WD) - Client"),
    ("b", "Phase 2 Page list - 5-11 Nov 2026 (4 WD) - Web Dev"),
    ("b", "Phase 3 Prototype - 12-27 Nov 2026 (12 WD) - Web Dev"),
    ("b", "Phase 4 Internal testing - 30 Nov-4 Dec 2026 (5 WD) - AA"),
    ("b", "Phase 5 Client review + feedback - 7-11 Dec 2026 (5 WD) - Client, then Web Dev"),
    ("b", "Phase 6 Handover - 14-18 Dec 2026 (5 WD) - Web Dev, then Client"),
    ("h2", "4.2 Realistic delivery mapped to dates"),
    ("b", "5-11 Nov - Final sitemap/URL plan, priorities, redirect map, content gap list"),
    ("b", "12-14 Nov - Visual system + dual-logo header/footer + finish Through Our Lens / Inside Story"),
    ("b", "17-19 Nov - Contact Us + Getting Started + enquiry/WhatsApp journey"),
    ("b", "20-21 Nov - Homepage + Our Programmes directory"),
    ("b", "24-27 Nov - Programme template + first batch + remaining pages as capacity allows"),
    ("b", "30 Nov-4 Dec - Internal testing (forms, links, redirects, SEO, tracking)"),
    ("b", "7-11 Dec - Formal client review + feedback integration"),
    ("b", "14-18 Dec - Final fixes, launch readiness, handover"),
    ("h2", "4.3 Fit assessment"),
    ("b", "Fits: core pages, dual-brand system, progressive staging reviews, mid-Dec handover"),
    ("b", "At risk if delayed: all ~17 programme pages fully populated + final About Us content"),
    ("b", "To stay on track: progressive reviews from 12 Nov; placeholders for pending content"),
    ("h1", "5. Concerns & technical dependencies"),
    ("b", "CMS programme template - confirm field model before bulk build of ~17 records"),
    ("b", "Dual-brand attribution - confirmed provider line required per programme before publish"),
    ("b", "Enquiry journey - confirm lead destination and response SLA publishability"),
    ("b", "URL/redirect plan - approve permanent redirects before implementation"),
    ("b", "Holiday Programmes - reconcile schedule; use deliberate campaign closure URL strategy"),
    ("b", "Design exploration - lock one shared visual system early"),
    ("b", "Fees/trial language - enquiry-led fees; trial wording only where confirmed"),
    ("h1", "6. Missing requirements from client"),
    ("h2", "Proceed with placeholders"),
    ("b", "About Us final copy; founder message/name/title/portrait; team profiles; About photos"),
    ("h2", "Still required / to confirm"),
    ("b", "M & A logo lockups; collaboration wording sign-off; per-programme attribution"),
    ("b", "2027 live vs launching labels; contact details/hours/map; testimonials permissions"),
    ("b", "Image/video permissions; enquiry ownership; holiday schedule; SEO/redirect confirmation"),
    ("h1", "7. Immediate next steps"),
    ("b", "Continue Through Our Lens and The Inside Story staging updates"),
    ("b", "Align internally on this sequence and dated timeline"),
    ("b", "Prepare short client-facing update"),
    ("b", "Begin visual system + Contact/Getting Started after Phase 2 approval"),
    ("h1", "8. Suggested client update note"),
    (
        "p",
        "The realistic build plan fits the first proposed timeline, with handover still targeted for "
        "14-18 December 2026. Progressive page reviews should happen during Phase 3 (not only Phase 5), "
        "and pending About Us / founder content should proceed with clearly labelled placeholders until "
        "final materials arrive. All layouts, content and design changes will be shared for client review "
        "and approval before publishing.",
    ),
    ("meta", "End of internal alignment plan | Prepared 5 November 2026"),
]


def build_pdf(path: Path) -> None:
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

    doc.save(path)
    page_count = doc.page_count
    doc.close()
    logger.info("PDF saved (%s pages): %s", page_count, path)


def main() -> None:
    try:
        MD_PATH.write_text(MARKDOWN, encoding="utf-8")
        logger.info("Markdown saved: %s", MD_PATH)
    except Exception:
        logger.exception("Failed to write Markdown")
        raise

    try:
        build_pdf(PDF_PATH)
    except Exception:
        logger.exception("Failed to write PDF")
        raise

    print(f"MD:  {MD_PATH}")
    print(f"PDF: {PDF_PATH}")
    print(f"DOCX: {OUTPUT_DIR / 'SAA-UT_Website_Revamp_Internal_Alignment_Plan.docx'}")


if __name__ == "__main__":
    main()
