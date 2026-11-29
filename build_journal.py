"""Generate portfolio project pages and participation lists from Markdown."""
import html
import re
import shutil
from pathlib import Path
from urllib.parse import quote, urlsplit

root = Path(__file__).resolve().parent
dist = root / "dist"
cards = []
escape = html.escape

# An activity or hackathon starts with a heading and can have a date,
# description, and external links. The homepage keeps its existing tabs.
def render_participation(filename, empty_message):
    path = root / "content" / filename
    entries = []
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("<!--"):
            continue
        if line.startswith("## "):
            entries.append(f"<h3>{escape(line[3:])}</h3>")
        elif not entries:
            raise ValueError(f"{path.name}: start each entry with ## Event name")
        else:
            entries.append(render_paragraph(line, path.name))
    return "\n    ".join(entries) or f"<p>{empty_message}</p>"


def render_paragraph(line, filename):
    """Turn one plain-text line or standalone Markdown link into HTML."""
    link = re.fullmatch(r"\[(.*?)\]\(([^)]+)\)", line)
    if link:
        label, url = link.groups()
        if urlsplit(url).scheme not in ("http", "https"):
            raise ValueError(f"{filename}: use an https:// or http:// link")
        return f'<p><a href="{escape(url)}">{escape(label)}</a></p>'
    return f"<p>{escape(line)}</p>"


def replace_section(page, name, content):
    """Replace the generated HTML between the matching homepage comments."""
    start = f"<!-- {name}:start -->"
    end = f"<!-- {name}:end -->"
    before, generated = page.split(start, 1)
    _, after = generated.split(end, 1)
    return before + start + content + end + after


# Each project folder becomes a homepage card and its own story page.
for story in sorted((root / "projects").glob("*/story.md")):
    slug = story.parent.name
    target = dist / "journal" / slug
    target.mkdir(parents=True, exist_ok=True)
    lines = story.read_text(encoding="utf-8").strip().splitlines()
    if not lines or not lines[0].startswith("# ") or not lines[0][2:].strip():
        raise ValueError(f"{story.relative_to(root)}: start with # Project title")
    title = escape(lines.pop(0).removeprefix("# ").strip())
    # Optional dated byline and one-paragraph deck; older stories can start with a heading.
    byline = ""
    summary = ""
    if lines and re.match(r"^\w+ \d{4} · ", lines[0]):
        byline = escape(lines.pop(0))
        if not lines or not lines[0].strip() or lines[0].startswith("#"):
            raise ValueError(f"{story.relative_to(root)}: add a summary after the date and category")
        summary = escape(lines.pop(0).strip())
    cover = story.parent / "cover.webp"
    route = f"journal/{quote(slug)}/"
    art = ""
    thumbnail = ""
    if cover.exists():
        shutil.copyfile(cover, target / cover.name)
        caption_file = story.parent / "cover-caption.txt"
        caption = escape(caption_file.read_text().strip()) if caption_file.exists() else "Project concept illustration"
        art = f'<figure class="story-art"><img src="cover.webp" alt=""><figcaption>{caption}</figcaption></figure>'
        thumbnail = f'<img loading="lazy" src="{route}cover.webp" alt="">'
        static_card = story.parent / "card.webp"
        if static_card.is_file():
            shutil.copyfile(static_card, target / static_card.name)
            thumbnail = f'<img loading="lazy" src="{route}card.webp" alt="">'
    previews = []
    for photo in sorted((story.parent / "preview").glob("*")):
        if photo.is_file() and photo.suffix.lower() in {".jpg", ".jpeg", ".png", ".webp", ".avif"}:
            folder = target / "preview"
            folder.mkdir(exist_ok=True)
            shutil.copyfile(photo, folder / photo.name)
            previews.append(f"{route}preview/{quote(photo.name)}")
    preview_attr = f' data-preview="{escape(" ".join(previews))}"' if previews and thumbnail and not static_card.is_file() else ""
    cards.append(f'''<a class="card project-card"{preview_attr} href="{route}index.html" target="_blank" rel="noopener">{thumbnail}
      <span class="card-body"><small>{byline}</small><strong>{title}</strong>
      <span>{summary}</span><span class="read">Read Project story</span></span></a>''')
    body = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        media = re.fullmatch(r"!\[(.*?)\]\(([^)]+)\)", line)
        link = re.fullmatch(r"\[(.*?)\]\(([^)]+)\)", line)
        if media:
            caption, filename = media.groups()
            path = story.parent / filename
            if path.resolve().parent not in (story.parent.resolve(), story.parent.resolve() / "preview"):
                raise ValueError("Keep entry media beside story.md or in preview/")
            relative = path.resolve().relative_to(story.parent.resolve())
            shutil.copyfile(path, target / relative)
            src = quote(relative.as_posix())
            if path.suffix.lower() in (".mp4", ".webm"):
                body.append(f'<figure><video controls preload="metadata" src="{src}"></video><figcaption>{escape(caption)}</figcaption></figure>')
            else:
                body.append(f'<figure><img loading="lazy" src="{src}" alt="{escape(caption)}"></figure>')
        elif link:
            label, url = link.groups()
            if url == "report.doc" and (story.parent / url).is_file():
                shutil.copyfile(story.parent / url, target / url)
            elif urlsplit(url).scheme not in ("http", "https"):
                raise ValueError("Project links must be HTTP or HTTPS URLs")
            body.append(f'<p><a class="contact" href="{escape(url)}">{escape(label)}</a></p>')
        elif line.startswith("## "):
            body.append(f"<h2>{escape(line[3:])}</h2>")
        else:
            body.append(f"<p>{escape(line)}</p>")
    page = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} · Prabhat Yadav</title><link rel="icon" href="../../prabhat-mark.svg"><link rel="stylesheet" href="../../style.css">
<link rel="stylesheet" href="../../story-tabs.css"><script defer src="../../story-tabs.js"></script></head>
<body><header class="glass-nav"><a class="brand" href="../../" aria-label="Prabhat Yadav home"><img class="brand-mark" src="../../prabhat-mark.svg" width="34" height="34" alt="">PY.</a>
<a class="contact" href="../../#projects">All projects</a></header>
<main class="project-story"><article><div class="story-opening"><div><small>{byline}</small><h1>{title}</h1><p>{summary}</p></div>{art}</div>
<div class="story-copy">{"".join(body)}</div></article></main>
<footer><a href="../../#projects" class="contact">Back to projects</a></footer></body></html>'''
    (target / "index.html").write_text(page, encoding="utf-8")

home = dist / "index.html"
page = home.read_text(encoding="utf-8")
card_grid = '\n<div class="cards project-cards">\n' + '\n'.join(cards) + '\n</div>\n  '
page = replace_section(page, "project-cards", card_grid)
activities = render_participation("activities.md", "No activities listed yet.")
hackathons = render_participation("hackathons.md", "No hackathons listed yet.")
page = replace_section(page, "activity-entries", f"\n    {activities}\n    ")
page = replace_section(page, "hackathon-entries", f"\n    {hackathons}\n    ")
home.write_text(page, encoding="utf-8")
