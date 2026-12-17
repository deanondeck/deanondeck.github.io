"""Submit changed public pages after deployment. Never resubmit the full sitemap."""
import json
import os
import subprocess
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

HOST = "deanondeck.com"
BASE = "https://" + HOST
KEY = os.environ["INDEXNOW_KEY"]
KEY_LOCATION = BASE + "/" + KEY + ".txt"


def read_url(url):
    with urllib.request.urlopen(url, timeout=30) as response:
        return response.read()


def changed_paths():
    result = subprocess.run(
        ["git", "diff", "--name-only", "HEAD^", "HEAD"],
        check=True, capture_output=True, text=True,
    )
    return result.stdout.splitlines()


def affected_urls(paths):
    urls = set()
    for path in paths:
        if path.startswith("content/pages/") and path.endswith(".json"):
            slug = path[len("content/pages/"):-len(".json")]
            urls.add(BASE + ("/" if slug == "index" else "/" + slug + "/"))
        elif path == "src/components/sections/PlanVoyage.tsx":
            urls.add(BASE + "/plan/")
            for slug in ("atlantis-events", "brand-g-vacations", "vacaya", "tryst-cruises"):
                urls.add(BASE + "/pride-at-sea/" + slug + "/")
        elif path.startswith(("src/", "content/")):
            print("Review URL mapping for changed file:", path)
    return urls


def main():
    with urllib.request.urlopen(KEY_LOCATION, timeout=30) as response:
        assert response.read().decode().strip() == KEY, "Live key mismatch"
    root = ET.fromstring(read_url(BASE + "/sitemap.xml"))
    canonical = {
        e.text.strip() for e in root.findall("{*}url/{*}loc")
        if e.text and urllib.parse.urlsplit(e.text.strip()).netloc == HOST
        and urllib.parse.urlsplit(e.text.strip()).scheme == "https"
    }
    if os.environ.get("EVENT_NAME") == "workflow_dispatch":
        requested = set(os.environ.get("MANUAL_URLS", "").split())
        if not requested or not requested <= canonical:
            raise ValueError("Manual URLs must be canonical sitemap URLs")
    else:
        requested = affected_urls(changed_paths())
    urls = sorted(requested & canonical)
    if not urls:
        print("No mapped changed canonical URLs; no submission.")
        return
    payload = json.dumps({"host": HOST, "key": KEY, "keyLocation": KEY_LOCATION, "urlList": urls}).encode()
    request = urllib.request.Request(
        "https://api.indexnow.org/indexnow", data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"}, method="POST",
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        print(f"IndexNow HTTP {response.status}; submitted {len(urls)} changed canonical URLs")
        assert response.status in (200, 202)


if __name__ == "__main__":
    main()
