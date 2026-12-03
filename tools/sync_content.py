#!/usr/bin/env python3
"""Keep content/ in step with content/toc.json.

  python3 tools/sync_content.py

For every chapter and section listed in toc.json this script:
  * fills in a missing "dir" (chapters) or "file" (sections) field in toc.json,
  * creates an empty markdown stub if the file does not exist yet.

It never overwrites or deletes anything you have written. Files on disk that
are not listed in toc.json are reported so you can spot renamed or removed sections.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
TOC = CONTENT / "toc.json"


def slugify(text: str) -> str:
    text = re.sub(r"\$([^$]*)\$", r"\1", text)
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def write_stub(path: Path, comment: str) -> bool:
    if path.exists():
        return False
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(f"<!-- {comment} -->\n", encoding="utf-8")
    return True


def main() -> int:
    toc = json.loads(TOC.read_text(encoding="utf-8"))
    created, expected = [], set()

    for part in toc["parts"]:
        for ch in part["chapters"]:
            ch.setdefault("dir", f"ch{ch['number']:02d}")
            index = CONTENT / ch["dir"] / "index.md"
            expected.add(index)
            if write_stub(index, f"Chapter {ch['number']}: {ch['title']}. Not yet written."):
                created.append(index)
            for sec in ch.get("sections", []):
                if "file" not in sec:
                    n = int(sec["id"].split(".")[-1])
                    sec["file"] = f"{n:02d}-{slugify(sec['title'])}.md"
                path = CONTENT / ch["dir"] / sec["file"]
                expected.add(path)
                if write_stub(path, f"Section {sec['id']}: {sec['title']}. Not yet written."):
                    created.append(path)

    for m in toc.get("frontmatter", []) + toc.get("backmatter", []):
        path = CONTENT / m["file"]
        expected.add(path)
        if write_stub(path, f"{m['title']}. Not yet written."):
            created.append(path)

    for extra in toc.get("extras", []):
        expected.add(ROOT / extra["file"])

    TOC.write_text(json.dumps(toc, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    home = CONTENT / "home.md"
    if write_stub(home, "Optional text shown on the home page, above the table of contents."):
        created.append(home)
    expected.add(home)

    orphans = [p for p in CONTENT.rglob("*.md") if p not in expected]

    print(f"Created {len(created)} stub file(s).")
    for p in created[:5]:
        print("  +", p.relative_to(ROOT))
    if len(created) > 5:
        print(f"  ... and {len(created) - 5} more")
    if orphans:
        print("\nFiles not listed in toc.json (renamed or removed sections?):")
        for p in sorted(orphans):
            print("  ?", p.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    sys.exit(main())
