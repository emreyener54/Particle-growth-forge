"""Star Slicer's legal texts, copied from the game's own backend so the two never differ.

    python scripts/import_legal.py [../StarSlicer]

The game's pages are the source. Run this again when they change.
"""
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", "StarSlicer"), "backend", "game")
updated = re.search(r'LAST_UPDATED = "([\d-]+)"', open(os.path.join(SRC, "legal.py"), encoding="utf-8").read()).group(1)
MAIL = '<a href="mailto:info@yenersolutions.com">info@yenersolutions.com</a>'
for doc in ("privacy", "terms", "support"):
    for lang in ("en", "tr"):
        t = open(os.path.join(SRC, "templates", "legal", f"{doc}_{lang}.html"), encoding="utf-8").read()
        t = re.search(r"{% block content %}(.*){% endblock %}", t, re.S).group(1)
        t = t.replace('{% include "legal/_contact.html" %}', MAIL).replace("{{ publisher }}", "Yener Solutions").replace("{{ updated }}", updated)
        t = re.sub(r'href="\.\./(privacy|terms|support)/\?lang=(en|tr)"', r'href="/starslicer-\1.html#\2"', t)
        assert "{{" not in t and "{%" not in t and "../" not in t, (doc, lang)
        with open(os.path.join(HERE, "..", "legal", f"starslicer-{doc}.{lang}.html"), "w", encoding="utf-8", newline="\n") as f:
            f.write(t.strip() + "\n")
print("6 written")
