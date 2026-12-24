"""Fail a static export when its indexable pages lack essential SEO metadata."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
import xml.etree.ElementTree as ET

BASE = "https://deanondeck.com"
OUT = Path("out")


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.meta = {}
        self.canonical = []
        self.links = set()

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key.lower()] = a.get("content", "")
        elif tag == "link" and a.get("rel") == "canonical":
            self.canonical.append(a.get("href", ""))
        elif tag == "a" and a.get("href"):
            self.links.add(a["href"])


def main():
    urls = {e.text.strip() for e in ET.parse(OUT / "sitemap.xml").findall("{*}url/{*}loc") if e.text}
    errors = []
    if not urls:
        raise SystemExit("Sitemap is empty")
    for url in sorted(urls):
        parsed = urlsplit(url)
        if parsed.scheme != "https" or parsed.netloc != urlsplit(BASE).netloc:
            errors.append(f"{url}: non-production sitemap URL")
            continue
        path = parsed.path.lstrip("/")
        file = OUT / (path + "index.html" if not path or path.endswith("/") else path)
        if not file.is_file():
            errors.append(f"{url}: missing exported HTML")
            continue
        page = Page()
        page.feed(file.read_text(encoding="utf-8"))
        if len(page.canonical) != 1 or urljoin(url, page.canonical[0]) != url:
            errors.append(f"{url}: missing or incorrect canonical")
        if len(page.meta.get("description", "").strip()) < 100:
            errors.append(f"{url}: description shorter than 100 characters")
        if "noindex" in page.meta.get("robots", "").lower():
            errors.append(f"{url}: sitemap page is noindex")
        for key in ("og:title", "og:description", "og:url", "og:image", "og:type",
                    "twitter:card", "twitter:title", "twitter:description", "twitter:image"):
            if not page.meta.get(key, "").strip():
                errors.append(f"{url}: missing {key}")
        for href in page.links:
            target = urlsplit(urljoin(url, href))
            if target.netloc != parsed.netloc or not target.path.endswith(".html"):
                continue
            canonical = BASE + target.path
            if canonical in urls:
                continue
            linked = OUT / target.path.lstrip("/")
            if linked.is_file():
                standalone = Page()
                standalone.feed(linked.read_text(encoding="utf-8"))
                if "noindex" not in standalone.meta.get("robots", "").lower():
                    errors.append(f"{url}: linked indexable HTML missing from sitemap: {canonical}")
    if errors:
        raise SystemExit("\n".join(sorted(set(errors))))
    print(f"SEO validation passed for {len(urls)} sitemap URLs")


if __name__ == "__main__":
    main()
