"""Resolve changed site files to the canonical pages that render them."""
import json
import posixpath
import re
import subprocess

IMPORT = re.compile(r'''(?:\bfrom\s*|\bimport\s*)["']([^"']+)["']''')
BINDING = re.compile(r'''import\s+(\w+)\s+from\s+["'](@/[^"']+)["']''')
GLOBAL = {
    "content/site.json", "src/app/layout.tsx",
    "src/app/[[...slug]]/page.tsx", "src/lib/sections/registry.ts",
}
ROOTS = ["src/components/SiteHeader.tsx", "src/components/SiteFooter.tsx",
         "src/components/StructuredData.tsx", "src/components/RevealObserver.tsx",
         "src/components/ScrollToTop.tsx", "src/lib/cms/loader.ts"]


def snapshot(ref):
    names = subprocess.check_output(
        ["git", "ls-tree", "-r", "--name-only", ref], text=True
    ).splitlines()
    files = {}
    for name in names:
        if (name.startswith("src/") and name.endswith((".ts", ".tsx"))) or (
            name.startswith("content/pages/") and name.endswith(".json")
        ):
            files[name] = subprocess.check_output(["git", "show", ref + ":" + name], text=True)
    return files


def resolve(source, spec, files):
    if spec.startswith("@/"):
        stem = "src/" + spec[2:]
    elif spec.startswith("."):
        stem = posixpath.normpath(posixpath.join(posixpath.dirname(source), spec))
    else:
        return None
    for candidate in (stem, stem + ".ts", stem + ".tsx", stem + "/index.ts", stem + "/index.tsx"):
        if candidate in files:
            return candidate
    return None


def page_dependencies(files):
    registry = files.get("src/lib/sections/registry.ts", "")
    imports = dict(BINDING.findall(registry))
    entries = dict(re.findall(r"\b(\w+)\s*:\s*(\w+)\s*,", registry))
    result = {}
    for path, contents in files.items():
        if not path.startswith("content/pages/") or not path.endswith(".json"):
            continue
        slug = path[len("content/pages/"):-5]
        url = "https://deanondeck.com" + ("/" if slug == "index" else "/" + slug + "/")
        deps = set(GLOBAL) | {path}
        pending = list(ROOTS)
        for section in json.loads(contents).get("sections", []):
            if section.get("hidden"):
                continue
            symbol = entries.get(section.get("type"))
            spec = imports.get(symbol)
            target = resolve("src/lib/sections/registry.ts", spec, files) if spec else None
            if target:
                pending.append(target)
        while pending:
            source = pending.pop()
            if source in deps or source not in files:
                continue
            deps.add(source)
            for spec in IMPORT.findall(files[source]):
                target = resolve(source, spec, files)
                if target and target not in deps:
                    pending.append(target)
        result[url] = deps
    return result


def affected_urls(paths, before, after):
    changed = set(paths)
    urls = set()
    mapped = set()
    for graph in (page_dependencies(before), page_dependencies(after)):
        for url, dependencies in graph.items():
            hits = changed & dependencies
            if hits:
                urls.add(url)
                mapped.update(hits)
    # Public standalone HTML is not generated from CMS page JSON.
    if "public/website-privacy.html" in changed:
        urls.add("https://deanondeck.com/website-privacy.html")
        mapped.add("public/website-privacy.html")
    for path in sorted(changed - mapped):
        if path.startswith(("src/", "content/")) and path.endswith((".ts", ".tsx", ".json")):
            print("Review URL mapping for changed file:", path)
    return urls
