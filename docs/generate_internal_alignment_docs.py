"""Generate internal alignment docs for SAA-UT website revamp."""

from __future__ import annotations

import logging
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Inches, Pt, RGBColor

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
logger = logging.getLogger(__name__)

OUTPUT_DIR = Path(__file__).resolve().parent
DOCX_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.docx"
PDF_PATH = OUTPUT_DIR / "SAA-UT_Website_Revamp_Internal_Alignment_Plan.pdf"

BRAND_RED = RGBColor(0xB5, 0x12, 0x32)
CHARCOAL = RGBColor(0x24, 0x24, 0x24)
MUTED = RGBColor(0x6B, 0x72, 0x80)


def set_run_font(run, size: int = 11, bold: bool = False, color: RGBColor = CHARCOAL) -> None:
    run.font.name = "Calibri"
    run._element.rPr.rFonts.set(qn("w:eastAsia"), "Calibri")
    run.font.size = Pt(size)
    run.bold = bold
    run.font.color.rgb = color


def add_heading_styled(doc: Document, text: str, level: int = 1) -> None:
    p = doc.add_heading(text, level=level)
    for run in p.runs:
        set_run_font(run, size=16 if level == 1 else 13, bold=True, color=BRAND_RED)


def add_para(doc: Document, text: str, *, bold: bool = False, size: int = 11, space_after: int = 8) -> None:
    p = doc.add_paragraph()
    run = p.add_run(text)
    set_run_font(run, size=size, bold=bold)
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.space_before = Pt(0)


def add_bullet(doc: Document, text: str, *, bold_prefix: str | None = None) -> None:
    p = doc.add_paragraph(style="List Bullet")
    if bold_prefix:
        run_b = p.add_run(bold_prefix)
        set_run_font(run_b, bold=True)
        run = p.add_run(text)
        set_run_font(run)
    else:
        run = p.add_run(text)
        set_run_font(run)
    p.paragraph_format.space_after = Pt(4)


def set_cell_shading(cell, hex_color: str) -> None:
    tc = cell._tePr if hasattr(cell, "_tePr") else cell._tc
    tc_pr = tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), hex_color)
    shd.set(qn("w:val"), "clear")
    tc_pr.append(shd)


def style_table(table) -> None:
    table.autofit = True
    for i, row in enumerate(table.rows):
        for cell in row.cells:
            for p in cell.paragraphs:
                for run in p.runs:
                    set_run_font(run, size=10, bold=(i == 0), color=RGBColor(0xFF, 0xFF, 0xFF) if i == 0 else CHARCOAL)
                p.paragraph_format.space_after = Pt(2)
                p.paragraph_format.space_before = Pt(2)
            if i == 0:
                set_cell_shading(cell, "B51232")
            elif i % 2 == 0:
                set_cell_shading(cell, "FFF5F6")


def add_table(doc: Document, headers: list[str], rows: list[list[str]], col_widths: list[float] | None = None) -> None:
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    for idx, text in enumerate(headers):
        hdr[idx].text = text
    for r_idx, row in enumerate(rows):
        for c_idx, text in enumerate(row):
            table.rows[r_idx + 1].cells[c_idx].text = text
    if col_widths:
        for row in table.rows:
            for idx, width in enumerate(col_widths):
                row.cells[idx].width = Inches(width)
    style_table(table)
    doc.add_paragraph()


def build_document() -> Document:
    doc = Document()

    section = doc.sections[0]
    section.top_margin = Inches(0.7)
    section.bottom_margin = Inches(0.7)
    section.left_margin = Inches(0.75)
    section.right_margin = Inches(0.75)

    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = title.add_run("SAA-UT Website Revamp")
    set_run_font(run, size=22, bold=True, color=BRAND_RED)

    subtitle = doc.add_paragraph()
    run = subtitle.add_run("Internal Alignment Plan — Implementation Sequence, Timeline & Open Requirements")
    set_run_font(run, size=12, bold=True)

    meta = doc.add_paragraph()
    run = meta.add_run(
        "Project: Speech Academy Asia Upper Thomson + M & A Education\n"
        "Source brief: Website Revamp Brief R1 (04 Nov 2026)\n"
        "Document date: 5 November 2026\n"
        "Purpose: Align internally before updating the client"
    )
    set_run_font(run, size=10, color=MUTED)
    meta.paragraph_format.space_after = Pt(12)

    # 1. Summary
    add_heading_styled(doc, "1. Executive summary", 1)
    add_para(
        doc,
        "We have reviewed the full website revamp brief covering sitemap, page structure, content hierarchy, "
        "programme pages, dual-brand presence (SAA-UT + M & A Education), navigation, enquiry journey, design/UX "
        "direction, seasonal pages, and SEO foundations.",
    )
    add_para(
        doc,
        "Recommendation: Proceed with progressive, page-by-page staging reviews (desktop + mobile), continue "
        "existing in-progress pages, use clearly labelled placeholders for pending About Us / founder content, "
        "and deliver against the first proposed timeline with handover targeted for 14–18 December 2026.",
    )

    # 2. Brief alignment
    add_heading_styled(doc, "2. Brief requirements reviewed", 1)
    add_bullet(doc, "Sitemap and navigation: Home, Our Programmes, Inside Our World, Getting Started, Contact Us; Holiday Programmes only during active campaigns.")
    add_bullet(doc, "Dual-brand presence in header/footer; collaboration wording on key pages; correct provider attribution on programme pages.")
    add_bullet(doc, "Our Programmes as central directory with five category cards and individual programme detail pages (~17 records).")
    add_bullet(doc, "One consistent enquiry journey with programme context carried into form/WhatsApp; trial language only where confirmed.")
    add_bullet(doc, "Editorial red-and-white visual system; restrained motion; progressive page reviews preferred.")
    add_bullet(doc, "SEO foundations, redirects (/academics → /our-programmes, /admissions → /getting-started), and launch checklist.")

    # 3. Implementation sequence
    add_heading_styled(doc, "3. Proposed implementation sequence & priorities", 1)
    add_para(
        doc,
        "Approval order for each page/section (per brief): structure → copy/imagery → desktop + mobile design → "
        "client approval before publishing.",
    )

    add_table(
        doc,
        ["Phase", "Priority", "Deliverables", "Rationale"],
        [
            [
                "A – Foundations",
                "High",
                "Shared visual system; dual-logo header/footer; enquiry/WhatsApp pattern; background treatment",
                "Unlocks consistent progressive reviews",
            ],
            [
                "B – In-flight pages",
                "High",
                "Complete/polish Through Our Lens and The Inside Story under Inside Our World",
                "Continue current progress; matches progressive review preference",
            ],
            [
                "C – Conversion core",
                "High",
                "Contact Us (/contact-us); Getting Started (/getting-started); shared enquiry form",
                "Enables consistent lead journey early",
            ],
            [
                "D – Discovery core",
                "High",
                "Homepage; Our Programmes directory (/our-programmes)",
                "Central navigation and programme discovery",
            ],
            [
                "E – Programme template",
                "High",
                "Reusable CMS programme template + first programme batch",
                "Template first, then scale to ~17 records",
            ],
            [
                "F – Remaining programmes",
                "Medium–High",
                "Full programme set across five categories",
                "Populate directory with complete detail pages",
            ],
            [
                "G – About Us",
                "Medium",
                "About Us layout with labelled placeholders until final copy/assets arrive",
                "Structure can proceed; content is client-dependent",
            ],
            [
                "H – Seasonal & launch",
                "Medium",
                "Holiday campaign handling; redirects; SEO/meta; tracking; QA",
                "Required before go-live; campaign items are time-sensitive",
            ],
        ],
        col_widths=[1.3, 1.0, 2.5, 2.0],
    )

    add_heading_styled(doc, "3.1 Suggested staging review batches", 2)
    add_bullet(doc, "Batch 1: Global chrome (header/footer/nav) + Contact Us / Getting Started")
    add_bullet(doc, "Batch 2: Homepage + Our Programmes directory")
    add_bullet(doc, "Batch 3: Programme template + first category batch")
    add_bullet(doc, "Batch 4: Remaining programme pages")
    add_bullet(doc, "Batch 5: About Us (once content ready) + SEO/redirects/seasonal closure plan")

    # 4. Timeline
    add_heading_styled(doc, "4. Realistic timeline (with dates)", 1)
    add_para(
        doc,
        "The realistic build plan fits the first proposed project timeline. Handover remains targeted for "
        "14–18 December 2026. Progressive staging reviews should occur during Phase 3, not only in Phase 5.",
    )

    add_heading_styled(doc, "4.1 First proposed timeline (baseline)", 2)
    add_table(
        doc,
        ["Phase", "Dates", "Working days", "Lead"],
        [
            ["Phase 1: Client materials and finalized requirements", "26 October – 4 November 2026", "8", "Client"],
            ["Phase 2: Page list", "5 – 11 November 2026", "4", "Web Dev"],
            ["Phase 3: Prototype", "12 – 27 November 2026", "12", "Web Dev"],
            ["Phase 4: Internal testing", "30 November – 4 December 2026", "5", "AA"],
            ["Phase 5: Client review and feedback integration", "7 – 11 December 2026", "5", "Client, then Web Dev"],
            ["Phase 6: Handover", "14 – 18 December 2026", "5", "Web Dev, then Client"],
        ],
        col_widths=[2.8, 2.2, 1.1, 1.3],
    )

    add_heading_styled(doc, "4.2 Realistic delivery plan mapped to dates", 2)
    add_table(
        doc,
        ["Phase / window", "Dates", "WD", "Realistic deliverables"],
        [
            [
                "Phase 1 – Client materials",
                "26 Oct – 4 Nov 2026",
                "8",
                "Complete. Brief received. Proceed with available content + labelled placeholders.",
            ],
            [
                "Phase 2 – Page list",
                "5 – 11 Nov 2026",
                "4",
                "Final sitemap/URL plan; page priorities; dual-brand rules; redirect map; content/asset gap list.",
            ],
            [
                "Phase 3a – Foundations + in-flight",
                "12 – 14 Nov 2026",
                "3",
                "Shared visual system; dual-logo header/footer; finish Through Our Lens / The Inside Story for staging.",
            ],
            [
                "Phase 3b – Conversion core",
                "17 – 19 Nov 2026",
                "3",
                "Contact Us + Getting Started + shared enquiry/WhatsApp journey (desktop + mobile).",
            ],
            [
                "Phase 3c – Discovery core",
                "20 – 21 Nov 2026",
                "2",
                "Homepage + Our Programmes directory on staging.",
            ],
            [
                "Phase 3d – Programme build",
                "24 – 27 Nov 2026",
                "4",
                "Programme template + first batch + remaining pages as capacity allows; About Us placeholders OK.",
            ],
            [
                "Phase 4 – Internal testing",
                "30 Nov – 4 Dec 2026",
                "5",
                "Cross-device QA; forms; links; redirects; SEO basics; tracking checklist.",
            ],
            [
                "Phase 5 – Client review + feedback",
                "7 – 11 Dec 2026",
                "5",
                "Formal review round + feedback integration (supplementing progressive Phase 3 reviews).",
            ],
            [
                "Phase 6 – Handover",
                "14 – 18 Dec 2026",
                "5",
                "Final fixes, launch readiness, handover.",
            ],
        ],
        col_widths=[1.8, 1.6, 0.5, 2.9],
    )

    add_heading_styled(doc, "4.3 Fit assessment", 2)
    add_bullet(doc, "Fits: Foundations, dual-brand chrome, Contact/Getting Started, Homepage, Our Programmes, programme template, progressive staging reviews, SEO/redirect prep, mid-December handover.", bold_prefix="Fits — ")
    add_bullet(doc, "All ~17 programme detail pages fully populated and final About Us (founder message, team, approved photos) if client content/approvals arrive late.", bold_prefix="At risk if delayed — ")
    add_bullet(doc, "Lock page list in Phase 2 this week; start progressive staging reviews from 12 Nov; keep About Us placeholders; do not wait for one big end-of-build review.", bold_prefix="To stay on track — ")

    # 5. Concerns
    add_heading_styled(doc, "5. Concerns, technical dependencies & early flags", 1)
    add_para(doc, "Flag early; do not proceed with major deviations without client approval.")
    add_bullet(doc, "Brief requires ~17 programme records, Chinese Public Speaking as one page with two levels, DSA Primary/Secondary as separate pages. Confirm live CMS field model before bulk build.", bold_prefix="CMS programme template — ")
    add_bullet(doc, "Shared branding must not imply joint delivery of every course. Each programme page needs a confirmed provider/collaboration line before publish.", bold_prefix="Dual-brand attribution — ")
    add_bullet(doc, "One consistent form + WhatsApp with programme context. Confirm lead destination and whether a response SLA can be published.", bold_prefix="Enquiry journey — ")
    add_bullet(doc, "Proposed moves: /academics → /our-programmes; /admissions → /getting-started; WhatsApp menu → /contact-us. Need approval before permanent redirects.", bold_prefix="URL / redirect plan — ")
    add_bullet(doc, "Campaign pages/banners must match latest operational schedule; expired campaigns need deliberate closure URL strategy (recommended evergreen /holiday-programmes holding page).", bold_prefix="Holiday Programmes — ")
    add_bullet(doc, "Brief suggests three hero treatments. Lock one shared system early to avoid rework across progressive reviews.", bold_prefix="Design exploration — ")
    add_bullet(doc, "No auto-rotating heroes or arrival pop-ups; respect reduced-motion; maintain contrast and touch targets.", bold_prefix="Accessibility / motion — ")
    add_bullet(doc, "Use “Contact us for current fees and availability”; reserve trial/assessment wording only where a trial offer is confirmed.", bold_prefix="Fees / trial language — ")

    # 6. Missing requirements
    add_heading_styled(doc, "6. Missing requirements & client inputs needed", 1)

    add_heading_styled(doc, "6.1 Can proceed with clearly labelled placeholders", 2)
    add_bullet(doc, "About Us final copy")
    add_bullet(doc, "Founder’s message (approved name + exact title + portrait)")
    add_bullet(doc, "Meet the team profiles / partner educator approvals")
    add_bullet(doc, "Supporting About Us photography")

    add_heading_styled(doc, "6.2 Still required / to confirm", 2)
    add_bullet(doc, "Final approved M & A Education logo usage (clear space; size balance with SAA-UT). Logo provided; confirm header/footer lockups.")
    add_bullet(doc, "Collaboration wording sign-off (default: “Speech Academy Asia Upper Thomson, in collaboration with M & A Education.”)")
    add_bullet(doc, "Per-programme delivery attribution (SAA-UT / M & A / shared)")
    add_bullet(doc, "Confirmed 2027 launch labels and which programmes are live vs “Launching January 2027”")
    add_bullet(doc, "Contact details verification: phone/WhatsApp call support, email, opening hours, public-holiday hours, map pin/entrance photo")
    add_bullet(doc, "Approved testimonials (wording, attribution, permissions) before homepage use")
    add_bullet(doc, "Image/video permissions for classroom, events, and children’s content; preferred hero photography")
    add_bullet(doc, "Enquiry ownership + whether any response-time promise may be shown")
    add_bullet(doc, "Holiday campaign latest schedule (if still active) or confirmation to close/archive")
    add_bullet(doc, "Confirmation of redirects and homepage/programme SEO title/description drafts")

    # 7. Immediate next steps
    add_heading_styled(doc, "7. Immediate next steps", 1)
    add_bullet(doc, "Continue progressing Through Our Lens and The Inside Story; share next staging updates for desktop + mobile review.")
    add_bullet(doc, "Align internally on this sequence and dated timeline.")
    add_bullet(doc, "Share a short client-facing version covering sequence, progressive review cadence, placeholders, and open confirmation list.")
    add_bullet(doc, "Begin shared visual system + Contact / Getting Started once Phase 2 page list is approved.")

    # 8. Client update note
    add_heading_styled(doc, "8. Suggested note for client update", 1)
    add_para(
        doc,
        "The realistic build plan fits the first proposed timeline, with handover still targeted for 14–18 December 2026. "
        "We will use 5–11 Nov for the page list/URL plan, 12–27 Nov for progressive prototype delivery on staging "
        "(desktop + mobile), 30 Nov–4 Dec for internal testing, 7–11 Dec for formal client review/feedback, and "
        "14–18 Dec for handover. To stay on schedule, progressive page reviews should happen during Phase 3 "
        "(not only in Phase 5), and pending About Us / founder content should proceed with clearly labelled "
        "placeholders until final materials arrive. All layouts, content and design changes will be shared for "
        "client review and approval before publishing.",
    )

    footer = doc.add_paragraph()
    run = footer.add_run(
        "— End of internal alignment plan —\n"
        "Prepared for internal use ahead of client update | 5 November 2026"
    )
    set_run_font(run, size=9, color=MUTED)
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER

    return doc


def convert_docx_to_pdf(docx_path: Path, pdf_path: Path) -> bool:
    """Convert DOCX to PDF via Microsoft Word COM if available."""
    try:
        import win32com.client  # type: ignore
    except ImportError:
        logger.warning("pywin32 not available; attempting Word via alternative method")
        try:
            import comtypes.client  # type: ignore
        except ImportError:
            logger.error("Neither pywin32 nor comtypes available for Word PDF export")
            return False
        word = comtypes.client.CreateObject("Word.Application")
        word.Visible = False
        doc = word.Documents.Open(str(docx_path))
        doc.SaveAs(str(pdf_path), FileFormat=17)
        doc.Close()
        word.Quit()
        return True

    word = None
    try:
        word = win32com.client.Dispatch("Word.Application")
        word.Visible = False
        doc = word.Documents.Open(str(docx_path))
        # 17 = wdFormatPDF
        doc.SaveAs(str(pdf_path), FileFormat=17)
        doc.Close()
        logger.info("PDF created via Word COM: %s", pdf_path)
        return True
    except Exception:
        logger.exception("Word COM PDF conversion failed")
        return False
    finally:
        if word is not None:
            try:
                word.Quit()
            except Exception:
                logger.exception("Failed to quit Word after PDF conversion")


def build_fallback_pdf(pdf_path: Path) -> None:
    """Create a clean multi-page PDF with pymupdf if Word export is unavailable."""
    import fitz

    doc = fitz.open()
    margin = 50
    fontsize = 10
    title_size = 16
    heading_size = 12

    pages_content = [
        [
            ("title", "SAA-UT Website Revamp"),
            ("sub", "Internal Alignment Plan — Implementation Sequence, Timeline & Open Requirements"),
            ("meta", "Project: Speech Academy Asia Upper Thomson + M & A Education"),
            ("meta", "Source brief: Website Revamp Brief R1 (04 Nov 2026)"),
            ("meta", "Document date: 5 November 2026"),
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
                "deliver against the first proposed timeline with handover targeted for 14–18 December 2026.",
            ),
            ("h1", "2. Brief requirements reviewed"),
            ("b", "Home, Our Programmes, Inside Our World, Getting Started, Contact Us; Holiday Programmes only during campaigns."),
            ("b", "Dual-brand header/footer; collaboration wording; correct provider attribution on programme pages."),
            ("b", "Our Programmes directory with five categories and individual programme detail pages (~17 records)."),
            ("b", "One consistent enquiry journey with programme context in form/WhatsApp."),
            ("b", "Editorial red-and-white visual system; progressive page reviews preferred."),
            ("b", "SEO foundations and redirects: /academics → /our-programmes; /admissions → /getting-started."),
            ("h1", "3. Proposed implementation sequence"),
            ("b", "A Foundations (High) — visual system, dual-logo chrome, enquiry pattern"),
            ("b", "B In-flight pages (High) — Through Our Lens, The Inside Story"),
            ("b", "C Conversion core (High) — Contact Us, Getting Started, shared enquiry form"),
            ("b", "D Discovery core (High) — Homepage, Our Programmes directory"),
            ("b", "E Programme template (High) — reusable CMS template + first batch"),
            ("b", "F Remaining programmes (Medium–High) — full set across five categories"),
            ("b", "G About Us (Medium) — layout + labelled placeholders until final content"),
            ("b", "H Seasonal & launch (Medium) — holiday handling, redirects, SEO, QA"),
        ],
        [
            ("h1", "4. Realistic timeline (with dates)"),
            ("p", "Fits the first proposed timeline. Handover target: 14–18 December 2026."),
            ("h2", "4.1 First proposed timeline"),
            ("b", "Phase 1 Client materials — 26 Oct–4 Nov 2026 (8 WD) — Client"),
            ("b", "Phase 2 Page list — 5–11 Nov 2026 (4 WD) — Web Dev"),
            ("b", "Phase 3 Prototype — 12–27 Nov 2026 (12 WD) — Web Dev"),
            ("b", "Phase 4 Internal testing — 30 Nov–4 Dec 2026 (5 WD) — AA"),
            ("b", "Phase 5 Client review + feedback — 7–11 Dec 2026 (5 WD) — Client, then Web Dev"),
            ("b", "Phase 6 Handover — 14–18 Dec 2026 (5 WD) — Web Dev, then Client"),
            ("h2", "4.2 Realistic delivery mapped to dates"),
            ("b", "5–11 Nov — Final sitemap/URL plan, priorities, redirect map, content gap list"),
            ("b", "12–14 Nov — Visual system + dual-logo header/footer + finish Through Our Lens / Inside Story"),
            ("b", "17–19 Nov — Contact Us + Getting Started + enquiry/WhatsApp journey"),
            ("b", "20–21 Nov — Homepage + Our Programmes directory"),
            ("b", "24–27 Nov — Programme template + first batch + remaining pages as capacity allows"),
            ("b", "30 Nov–4 Dec — Internal testing (forms, links, redirects, SEO, tracking)"),
            ("b", "7–11 Dec — Formal client review + feedback integration"),
            ("b", "14–18 Dec — Final fixes, launch readiness, handover"),
            ("h2", "4.3 Fit assessment"),
            ("b", "Fits: core pages, dual-brand system, progressive staging reviews, mid-Dec handover"),
            ("b", "At risk if delayed: all ~17 programme pages fully populated + final About Us content"),
            ("b", "To stay on track: progressive reviews from 12 Nov; placeholders for pending content"),
        ],
        [
            ("h1", "5. Concerns & technical dependencies"),
            ("b", "CMS programme template — confirm field model before bulk build of ~17 records"),
            ("b", "Dual-brand attribution — confirmed provider line required per programme before publish"),
            ("b", "Enquiry journey — confirm lead destination and response SLA publishability"),
            ("b", "URL/redirect plan — approve permanent redirects before implementation"),
            ("b", "Holiday Programmes — reconcile schedule; use deliberate campaign closure URL strategy"),
            ("b", "Design exploration — lock one shared visual system early"),
            ("b", "Fees/trial language — enquiry-led fees; trial wording only where confirmed"),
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
                "14–18 December 2026. Progressive page reviews should happen during Phase 3 (not only Phase 5), "
                "and pending About Us / founder content should proceed with clearly labelled placeholders until "
                "final materials arrive. All layouts, content and design changes will be shared for client review "
                "and approval before publishing.",
            ),
            ("meta", "End of internal alignment plan | Prepared 5 November 2026"),
        ],
    ]

    for page_blocks in pages_content:
        page = doc.new_page(width=595, height=842)
        y = margin
        for kind, text in page_blocks:
            if kind == "title":
                page.insert_text((margin, y), text, fontsize=title_size, fontname="helv", color=(0.71, 0.07, 0.20))
                y += 24
            elif kind == "sub":
                page.insert_text((margin, y), text, fontsize=11, fontname="helv", color=(0.14, 0.14, 0.14))
                y += 18
            elif kind == "meta":
                page.insert_text((margin, y), text, fontsize=9, fontname="helv", color=(0.42, 0.45, 0.50))
                y += 14
            elif kind == "h1":
                y += 10
                page.insert_text((margin, y), text, fontsize=heading_size, fontname="helv", color=(0.71, 0.07, 0.20))
                y += 18
            elif kind == "h2":
                y += 8
                page.insert_text((margin, y), text, fontsize=11, fontname="helv", color=(0.71, 0.07, 0.20))
                y += 16
            elif kind == "b":
                rect = fitz.Rect(margin, y - 10, 595 - margin, y + 40)
                overflow = page.insert_textbox(rect, "• " + text, fontsize=fontsize, fontname="helv", color=(0.14, 0.14, 0.14), align=0)
                used = 28 if overflow < 0 else 16
                y += used
            elif kind == "p":
                rect = fitz.Rect(margin, y - 10, 595 - margin, y + 70)
                overflow = page.insert_textbox(rect, text, fontsize=fontsize, fontname="helv", color=(0.14, 0.14, 0.14), align=0)
                used = 55 if overflow < 0 else 36
                y += used
            if y > 790:
                break

    doc.save(pdf_path)
    doc.close()
    logger.info("Fallback PDF created: %s", pdf_path)


def main() -> None:
    try:
        document = build_document()
        document.save(DOCX_PATH)
        logger.info("DOCX saved: %s", DOCX_PATH)
    except Exception:
        logger.exception("Failed to generate DOCX")
        raise

    converted = convert_docx_to_pdf(DOCX_PATH, PDF_PATH)
    if not converted:
        try:
            build_fallback_pdf(PDF_PATH)
        except Exception:
            logger.exception("Failed to generate fallback PDF")
            raise

    print(f"DOCX: {DOCX_PATH}")
    print(f"PDF:  {PDF_PATH}")


if __name__ == "__main__":
    main()
