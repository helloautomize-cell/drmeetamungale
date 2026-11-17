#!/usr/bin/env python3
"""Build content/answers/answers.json from the doctor-approved answer-page file.

Usage:  python3 -I scripts/build-answers.py <approved-file.md> [repo-root]

The approved file holds 30 patient answer pages (direct answer, full guide,
FAQ, related questions, related pages, reviewer, sources, structured data)
plus a clinic-notes appendix with meta titles, descriptions and excerpts.

Content is carried over verbatim. What changes:
  * pages live under /answers/<slug>/ (not the upgrade URLs the file
    proposed) so the existing ranking pages stay untouched;
  * internal links are resolved: live routes stay, links to pages that only
    exist as answer pages point to the answer page, links to pages that do
    not exist become plain text;
  * the clinic notes (Gujarati drafts, image prompts, developer notes) and
    "Note for the developer" lines are never published;
  * the structured data is re-keyed to the answer URL and to the site's
    existing entity @ids (#clinic, /doctors/<slug>/#physician).
"""
import json
import re
import sys
from pathlib import Path

SRC = Path(sys.argv[1])
ROOT = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent
BASE = "https://mungaleeyehospital.com"
import datetime as _dt
# Doctor approval started 14 Oct 2026, one page a day in file order
# (page 1 = 14 Oct ... page 30 = 12 Nov). Last reviewed = go-live review.
APPROVAL_START = _dt.date(2026, 10, 14)
REVIEWED = "2026-11-17"
MODIFIED = "2026-11-17"


def published_for(n):
    return (APPROVAL_START + _dt.timedelta(days=n - 1)).isoformat()

# ── Answer-page URL plan ─────────────────────────────────────────────────
# slug, absolute <title> (≤60, question-led where an existing page already
# owns the keyword), primary existing page the answer supports.
PLAN = {
    1: ("dr-sachin-mungale-glaucoma-specialist-vadodara",
        "Who Is Dr. Sachin Mungale? Glaucoma Specialist, Vadodara",
        "/doctors/sachin-mungale/"),
    2: ("dr-meeta-mungale-cornea-specialist-vadodara",
        "Who Is Dr. Meeta Mungale? Cornea Specialist, Vadodara",
        "/doctors/meeta-mungale/"),
    3: ("mungale-eye-hospital-kothi-location-timings-visit",
        "Visiting Mungale Eye Hospital, Kothi: Timings, What to Bring",
        "/contact-us/"),
    4: ("which-eye-specialist-to-see-vadodara",
        "Eye Specialist in Vadodara: Which Doctor for Your Problem",
        "/doctors/"),
    5: ("complete-eye-examination-what-is-checked",
        "Complete Eye Check-up in Vadodara: Tests, Time, How Often",
        "/blog/eye-checkup-after-forty-tests-frequency-warning-signs/"),
    6: ("eye-checkup-after-40-elderly-parents",
        "Eye Check-Up for Elderly Parents: Which Tests, How Often",
        "/blog/eye-checkup-after-forty-tests-frequency-warning-signs/"),
    7: ("blurred-vision-getting-worse-cornea-cataract-pressure",
        "Blurred Vision Getting Worse? Causes and Tests, Vadodara",
        "/blog/blurry-vision-after-40-causes/"),
    8: ("glasses-not-giving-clear-vision",
        "Glasses Not Giving Clear Vision? Causes and Specialty Lenses",
        "/treatments/optical-contact-lenses/"),
    9: ("cornea-evaluation-tests-explained",
        "What Is Checked in a Cornea Evaluation? Tests Explained",
        "/treatments/cornea-evaluation/"),
    10: ("cornea-specialist-vs-general-eye-doctor",
         "Cornea Specialist vs Ophthalmologist: When to See Which",
         "/doctors/meeta-mungale/"),
    11: ("pachymetry-corneal-thickness-test",
         "Pachymetry Test in Vadodara: Corneal Thickness Explained",
         "/treatments/cornea-evaluation/"),
    12: ("corneal-topography-tomography-test",
         "Corneal Topography and Tomography Test in Vadodara",
         "/treatments/cornea-evaluation/"),
    13: ("corneal-treatment-options-explained",
         "Which Corneal Treatment Do I Need? Options Explained",
         "/treatments/corneal-treatments/"),
    14: ("irregular-cornea-keratoconus-explained",
         "Told Your Cornea Is Irregular? Keratoconus Answers",
         "/blog/keratoconus-symptoms-causes-diagnosis-treatment/"),
    15: ("corneal-transplant-when-needed-types-recovery",
         "Need a Corneal Transplant? When, Which Type, Recovery",
         "/blog/corneal-transplant-surgery/"),
    16: ("red-painful-eye-blurred-vision-corneal-ulcer",
         "Red, Painful Eye or Corneal Ulcer? When to See a Doctor Fast",
         "/blog/corneal-ulcer-keratitis-symptoms-treatment/"),
    17: ("specialty-contact-lenses-irregular-cornea",
         "Specialty Contact Lenses Vadodara: RGP, Rose K and Scleral",
         "/treatments/optical-contact-lenses/"),
    18: ("dry-eye-evaluation-idra-test",
         "Dry Eye Test in Vadodara: IDRA Tear Film and Gland Analysis",
         "/treatments/cornea-evaluation/"),
    19: ("burning-gritty-watery-eyes-dry-eye",
         "Burning, Gritty Eyes Every Day? Dry Eye Signs and Who to See",
         "/blog/dry-eye-disease-causes-symptoms-treatment/"),
    20: ("computer-dry-tired-eyes-what-helps",
         "Computer Dry Eyes: 20-20-20 Rule, Desk Set-Up and Checks",
         "/blog/screen-time-dry-eyes-20-20-20-rule/"),
    21: ("dry-eye-keeps-coming-back",
         "Dry Eye Keeps Coming Back? Why Drops Fail and What Helps",
         "/blog/can-dry-eye-be-cured-permanently/"),
    22: ("glaucoma-test-what-happens",
         "Glaucoma Test in Vadodara: Pressure, OCT and Visual Field",
         "/treatments/glaucoma-evaluation/"),
    23: ("high-eye-pressure-normal-vision",
         "High Eye Pressure, Normal Vision? Meaning and Next Steps",
         "/treatments/glaucoma-evaluation/"),
    24: ("glaucoma-in-the-family-when-to-test",
         "Glaucoma Runs in Your Family? When to Test and How Often",
         "/treatments/glaucoma-evaluation/"),
    25: ("how-is-glaucoma-treated-drops-laser-surgery",
         "How Is Glaucoma Treated? Drops, Laser or Surgery Explained",
         "/treatments/glaucoma-treatments/"),
    26: ("living-with-glaucoma-follow-up-second-opinion",
         "Glaucoma Follow-Up and Second Opinions in Vadodara",
         "/blog/can-glaucoma-be-cured/"),
    27: ("choosing-cataract-surgeon-lens-recovery",
         "Choosing a Cataract Surgeon: Tests, Lenses and Recovery",
         "/treatments/cataract-surgery/"),
    28: ("cloudy-vision-glare-cataract-when-surgery",
         "Cataract Signs: When Is Surgery Really Needed? Vadodara",
         "/blog/when-cataract-needs-surgery-signs/"),
    29: ("what-decides-cataract-surgery-cost",
         "What Decides Cataract Surgery Cost? Lens, Insurance, Schemes",
         "/blog/cataract-surgery-cost-vadodara/"),
    30: ("glasses-or-contact-lenses-test-fitting-care",
         "Glasses or Contact Lenses? Eye Test, Fitting, Lens Care",
         "/treatments/optical-contact-lenses/"),
}

# Named spokes the file lists without URLs.
SPOKE_OVERRIDES = {
    15: ["/blog/corneal-transplant-recovery-first-6-months/", "/blog/can-corneal-transplant-restore-vision/"],
    16: ["/blog/bacterial-fungal-viral-keratitis-difference/", "/blog/how-long-corneal-ulcer-takes-to-heal/",
         "/blog/corneal-ulcer-left-untreated/", "/blog/contact-lenses-corneal-ulcer-risk/"],
    27: ["/blog/cataract-lens-types-monofocal-toric-multifocal-edof/",
         "/blog/cataract-surgery-recovery-week-by-week/", "/blog/phaco-vs-msics-cataract-surgery-difference/"],
}
# Spokes the file says to hold until scope is confirmed.
HOLD_PATHS = {"/blog/ahmed-glaucoma-valve-surgery/"}


# ── Live routes and their titles (read from the repo) ────────────────────
def live_routes():
    titles = {}
    idx = (ROOT / "content/blog/index.ts").read_text()
    for m in re.finditer(r'slug: "([^"]+)",[\s\S]*?\btitle: "((?:[^"\\]|\\.)*)"', idx):
        titles.setdefault("/blog/%s/" % m.group(1), json.loads('"%s"' % m.group(2)))
    for f in sorted((ROOT / "content/blog-support").glob("[0-9]*-[0-9]*.ts")):
        t = f.read_text()
        s = re.search(r'slug: "([^"]+)"', t)
        ti = re.search(r'\btitle: "((?:[^"\\]|\\.)*)"', t)
        if s and ti:
            titles["/blog/%s/" % s.group(1)] = json.loads('"%s"' % ti.group(1))
    titles.update({
        "/treatments/cornea-evaluation/": "Cornea Evaluation",
        "/treatments/corneal-treatments/": "Corneal Treatments",
        "/treatments/glaucoma-evaluation/": "Glaucoma Evaluation",
        "/treatments/glaucoma-treatments/": "Glaucoma Treatments",
        "/treatments/cataract-surgery/": "Cataract Surgery",
        "/treatments/optical-contact-lenses/": "Optical & Contact Lenses",
        "/doctors/sachin-mungale/": "Dr. Sachin Mungale",
        "/doctors/meeta-mungale/": "Dr. Meeta Mungale",
        "/doctors/": "Our Doctors",
        "/contact-us/": "Contact Us",
        "/about-us/": "About Us",
        "/insurance-cashless/": "Insurance & Cashless",
        "/faqs/": "FAQs",
        "/": "Home",
    })
    return titles


LIVE = live_routes()


def clean_title(t):
    return re.sub(r"&#(\d+);", lambda m: chr(int(m.group(1))), t).replace("&amp;", "&")


# ── Source parsing ───────────────────────────────────────────────────────
raw = SRC.read_text()
json_blocks = re.findall(r"```json\n(.*?)```", raw, re.S)
assert len(json_blocks) == 30, len(json_blocks)
notes_at = raw.index('<a id="clinic-notes"></a>')
pages_raw = raw[:notes_at]
notes_raw = raw[notes_at:]

# Proposed URL per page (Contents table).
PROPOSED = {}
for m in re.finditer(r"^\| (\d+) \| \[[^\]]+\]\(#page-\d+\) \| (https://\S+) \|", raw, re.M):
    PROPOSED[int(m.group(1))] = m.group(2).replace(BASE, "")
assert len(PROPOSED) == 30
ANSWER_URL = {n: "/answers/%s/" % PLAN[n][0] for n in PLAN}
PROPOSED_TO_N = {v: k for k, v in PROPOSED.items()}

# Clinic-notes meta.
NOTES = {}
for m in re.finditer(r"^## Page (\d+):.*?(?=^## Page \d+:|\Z)", notes_raw, re.M | re.S):
    n = int(m.group(1))
    block = m.group(0)
    def grab(label):
        mm = re.search(r"- \*\*%s:\*\* (.+)" % re.escape(label), block)
        return mm.group(1).strip() if mm else None
    slug_note = grab("Slug note") or ""
    NOTES[n] = {
        "metaTitle": grab("Meta title"),
        "metaDescription": grab("Meta description"),
        "excerpt": grab("Excerpt"),
        "slugNotePaths": re.findall(r"(?:https://mungaleeyehospital\.com)?(/blog/[a-z0-9-]+/)", slug_note),
    }
assert len(NOTES) == 30


def resolve_internal(path, own_n):
    """Where an internal link should point: (href or None)."""
    path = path.split("#")[0]
    if not path.endswith("/"):
        path += "/"
    if path in HOLD_PATHS:
        return None
    if path in LIVE:
        return path
    n = PROPOSED_TO_N.get(path)
    if n is not None:
        return ANSWER_URL[n]
    return None


LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)\s]+)\)")


def fix_links(text, own_n, report):
    def sub(m):
        label, url = m.group(1), m.group(2)
        if url.startswith(BASE) or url.startswith("/"):
            path = url.replace(BASE, "") or "/"
            href = resolve_internal(path, own_n)
            if href is None:
                report.append((own_n, label, url))
                return label
            return "[%s](%s)" % (label, href)
        return m.group(0)
    return LINK_RE.sub(sub, text)


def parse_blocks(lines, n, report):
    blocks, para = [], []

    def flush():
        if para:
            blocks.append({"t": "p", "md": fix_links(" ".join(para), n, report)})
            para.clear()

    i = 0
    while i < len(lines):
        line = lines[i].rstrip()
        if not line.strip():
            flush(); i += 1; continue
        if line.startswith("## "):
            flush(); blocks.append({"t": "h2", "text": line[3:].strip()}); i += 1; continue
        if line.startswith("### "):
            flush(); blocks.append({"t": "h3", "text": line[4:].strip()}); i += 1; continue
        if line.startswith("> "):
            flush()
            q = []
            while i < len(lines) and lines[i].startswith(">"):
                q.append(lines[i][1:].strip()); i += 1
            title = re.match(r"\*\*(.+?)\*\*$", q[0])
            body = q[1:] if title else q
            blocks.append({"t": "callout", "title": title.group(1) if title else "",
                           "md": fix_links(" ".join(body), n, report)})
            continue
        if line.startswith("|"):
            flush()
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip().strip("|").split("|")]
                rows.append([fix_links(c, n, report) for c in cells]); i += 1
            head, body = rows[0], [r for r in rows[2:]]
            blocks.append({"t": "table", "head": head, "rows": body})
            continue
        if re.match(r"^[-*] ", line):
            flush(); items = []
            while i < len(lines) and re.match(r"^[-*] ", lines[i]):
                items.append(fix_links(lines[i][2:].strip(), n, report)); i += 1
            blocks.append({"t": "ul", "items": items}); continue
        if re.match(r"^\d+\. ", line):
            flush(); items = []
            while i < len(lines) and re.match(r"^\d+\. ", lines[i]):
                items.append(fix_links(re.sub(r"^\d+\. ", "", lines[i]).strip(), n, report)); i += 1
            blocks.append({"t": "ol", "items": items}); continue
        para.append(line.strip()); i += 1
    flush()
    return blocks


def reviewers_from(line):
    found = []
    for m in re.finditer(r"Dr\. (Sachin|Meeta) Mungale", line):
        k = m.group(1).lower()
        if k not in found:
            found.append(k)
    return found


def section(text, name):
    m = re.search(r"^## %s\n(.*?)(?=^## |\Z)" % re.escape(name), text, re.M | re.S)
    return m.group(1).strip() if m else ""


def remap_ids(obj, n):
    own_old = BASE + PROPOSED[n]
    own_new = BASE + ANSWER_URL[n]
    def fix(s):
        if s == BASE + "/#hospital":
            return BASE + "/#clinic"
        if s == BASE + "/#dr-sachin-mungale":
            return BASE + "/doctors/sachin-mungale/#physician"
        if s == BASE + "/#dr-meeta-mungale":
            return BASE + "/doctors/meeta-mungale/#physician"
        if s.startswith(own_old) and (len(s) == len(own_old) or s[len(own_old)] == "#"):
            return own_new + s[len(own_old):]
        for k, p in PROPOSED.items():
            full = BASE + p
            if s.startswith(full) and (len(s) == len(full) or s[len(full)] == "#") and p not in LIVE:
                return BASE + ANSWER_URL[k] + s[len(full):]
        return s
    if isinstance(obj, dict):
        return {k: remap_ids(v, n) for k, v in obj.items()}
    if isinstance(obj, list):
        return [remap_ids(v, n) for v in obj]
    if isinstance(obj, str):
        return fix(obj)
    return obj


DROP_TYPES = {"Person", "IndividualPhysician", "MedicalClinic", "Hospital", "BreadcrumbList", "FAQPage"}


def build_schema(n, page):
    graph = json.loads(json_blocks[n - 1])["@graph"]
    graph = remap_ids(graph, n)
    out = []
    for node in graph:
        types = node.get("@type")
        tl = types if isinstance(types, list) else [types]
        if any(t in DROP_TYPES for t in tl):
            continue
        out.append(node)
    main = out[0]
    url = BASE + page["url"]
    if main.get("mainEntity"):
        about = main.get("about")
        if not about:
            main["about"] = main["mainEntity"]
        main.pop("mainEntity")
    main.update({
        "@type": "MedicalWebPage",
        "@id": url + "#webpage",
        "url": url,
        "name": page["seoTitle"],
        "headline": page["title"] if len(page["title"]) <= 110 else page["metaTitle"],
        "description": page["metaDescription"],
        "abstract": page["directAnswerText"],
        "inLanguage": "en-IN",
        "datePublished": page["published"],
        "dateModified": MODIFIED,
        "lastReviewed": REVIEWED,
        "author": {"@id": BASE + "/#clinic"},
        "publisher": {"@id": BASE + "/#clinic"},
        "reviewedBy": [{"@id": BASE + "/doctors/%s-mungale/#physician" % k} for k in page["reviewedBy"]]
        if len(page["reviewedBy"]) > 1 else {"@id": BASE + "/doctors/%s-mungale/#physician" % page["reviewedBy"][0]},
        "isPartOf": [{"@id": BASE + "/#website"}, {"@id": BASE + "/answers/#collection"}],
        "breadcrumb": {"@id": url + "#breadcrumb"},
        "speakable": {"@type": "SpeakableSpecification", "cssSelector": ["#direct-answer"]},
        "relatedLink": [BASE + page["primaryPage"]],
    })
    main.pop("audience", None)
    main["audience"] = {"@type": "PatientsAudience"}
    # performer is not a schema.org property of SurgicalProcedure (file note p.27)
    for node in out:
        node.pop("performer", None)
    return out


pages = []
report = []
chunks = re.split(r'<a id="page-(\d+)"></a>\n', pages_raw)
for j in range(1, len(chunks), 2):
    n = int(chunks[j])
    text = chunks[j + 1].split("\n---\n")[0]
    h1 = re.search(r"^# \d+\. (.+)$", text, re.M).group(1).strip()
    topic = re.search(r"\*\*Topic:\*\* (.+?) ·", text).group(1).strip()
    read = int(re.search(r"\*\*Read time:\*\* (\d+)", text).group(1))
    rev_line = re.search(r"^\*Medically reviewed.+\*$", text, re.M).group(0)
    who = re.search(r"\*\*Who this page is for:\*\* (.+)", text).group(1).strip()
    da = re.search(r"> \*\*Direct answer\*\*\n> (.+)", text).group(1).strip()

    body_start = text.index("## The full guide")
    body_end = text.index("## Frequently asked questions")
    body_lines = text[body_start:body_end].splitlines()
    blocks = parse_blocks(body_lines, n, report)

    faq_txt = section(text, "Frequently asked questions")
    faqs = []
    for m in re.finditer(r"^### ([^\n]+)\n(.+?)(?=^### |\Z)", faq_txt, re.M | re.S):
        faqs.append({"q": m.group(1).strip(), "a": fix_links(" ".join(m.group(2).split()), n, report)})

    rq = [l[2:].strip() for l in section(text, "Related questions this page covers").splitlines() if l.startswith("- ")]

    related, seen = [], set()
    def add(href, label):
        if href and href not in seen and href != ANSWER_URL[n]:
            seen.add(href); related.append({"href": href, "label": label})
    spokes = []
    for line in section(text, "Related pages").splitlines():
        line = line.lstrip("• ").strip()
        if not line:
            continue
        pnums = [int(x) for x in re.findall(r"\bP(\d{2})\b", line)]
        if pnums and not line.startswith("Existing"):
            if len(pnums) > 1:
                for p in pnums:
                    add(ANSWER_URL[p], None)
            else:
                label = line.split(" (")[0].strip()
                add(ANSWER_URL[pnums[0]], label)
            continue
        for p in re.findall(r"(/[a-z0-9/-]+/)", line):
            if p in LIVE and p not in HOLD_PATHS:
                spokes.append(p)
                if not line.startswith("Existing"):
                    add(p, line.split(" (")[0].strip())
    for p in SPOKE_OVERRIDES.get(n, []):
        spokes.append(p)

    author = section(text, "Author and medical reviewer").replace("Last reviewed 14 November 2026", "Last reviewed 17 November 2026")
    sources = [re.sub(r"^\d+\. ", "", l).strip() for l in section(text, "Sources").splitlines() if re.match(r"^\d+\. ", l)]

    slug, seo_title, primary = PLAN[n]
    note = NOTES[n]
    page = {
        "n": n,
        "slug": slug,
        "url": ANSWER_URL[n],
        "title": h1,
        "shortTitle": re.search(r"\*\*Page title:\*\* (.+?)\s*$", text, re.M).group(1).strip(),
        "seoTitle": seo_title,
        "metaTitle": note["metaTitle"],
        "metaDescription": note["metaDescription"],
        "excerpt": note["excerpt"],
        "topic": topic,
        "readMinutes": read,
        "reviewedBy": reviewers_from(rev_line),
        "reviewStatement": rev_line.strip("*").replace("Last reviewed 14 November 2026", "Last reviewed 17 November 2026"),
        "published": published_for(n),
        "reviewed": REVIEWED,
        "whoFor": who,
        "directAnswer": fix_links(da, n, report),
        "directAnswerText": LINK_RE.sub(r"\1", da),
        "blocks": blocks,
        "faqs": faqs,
        "relatedQuestions": rq,
        "related": related,
        "authorNote": author,
        "sources": sources,
        "primaryPage": primary,
        "primaryTitle": clean_title(LIVE[primary]),
        "supports": sorted(set(
            [primary]
            + ([PROPOSED[n]] if PROPOSED[n] in LIVE else [])
            + [p for p in note["slugNotePaths"] if p in LIVE]
            + spokes
        ) - HOLD_PATHS),
        "originalUrl": PROPOSED[n],
    }
    pages.append(page)

# Fill labels for multi-P related lines (doctor pairs) from the answer titles.
by_url = {p["url"]: p for p in pages}
for p in pages:
    for r in p["related"]:
        if not r["label"]:
            r["label"] = by_url[r["href"]]["shortTitle"]
        if r["href"].startswith("/answers/"):
            r["kind"] = "answer"
        else:
            r["kind"] = "page"
            r["label"] = clean_title(LIVE.get(r["href"], r["label"]))
for p in pages:
    p["schema"] = build_schema(p["n"], p)

pages.sort(key=lambda p: p["n"])
assert len(pages) == 30
out = ROOT / "content/answers/answers.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(pages, ensure_ascii=False, indent=1) + "\n")

print("pages:", len(pages))
for p in pages:
    print(p["n"], p["url"], len(p["seoTitle"]), len(p["metaDescription"] or ""), "faqs", len(p["faqs"]),
          "blocks", len(p["blocks"]), "rel", len(p["related"]), p["reviewedBy"])
print("unlinked (target page does not exist):")
for r in report:
    print("  P%02d" % r[0], r[1], "->", r[2])

# Light index for client components (treatment pages, rails): no bodies.
meta = [{k: p[k] for k in ("n", "slug", "url", "shortTitle", "topic", "excerpt", "primaryPage", "supports", "reviewedBy", "published")}
        for p in pages]
(ROOT / "content/answers/meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1) + "\n")
