#!/usr/bin/env python3
"""Günlük brief (.md) dosyasını PDF'e çevirir (macOS + Google Chrome gerekir).
Kullanım: python3 -I scripts/brief_pdf.py podcast/gunluk/2026-12-23.md [cikti.pdf]
Varsayılan çıktı: cikti/<dosya-adı>.pdf (cikti/ klasörü git'e girmez)."""
import html, re, subprocess, sys, tempfile
from pathlib import Path

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

def satir(t):
    t = html.escape(t)
    t = re.sub(r"\{\{(.+?)\}\}", r'<span class="d">\1</span>', t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(https?://[^\s<)]+)", r'<a href="\1">\1</a>', t)
    return t

def md_html(md):
    out, liste = [], False
    for ham in md.splitlines():
        s = ham.rstrip()
        if liste and not s.startswith("- "):
            out.append("</ul>"); liste = False
        if not s.strip(): continue
        if re.fullmatch(r"\*\*\[.+\]\*\*", s.strip()): out.append(f'<h3>{html.escape(s.strip()[2:-2])}</h3>')
        elif s.startswith("# "): out.append(f"<h1>{satir(s[2:])}</h1><hr>")
        elif s.startswith("## "): out.append(f"<h2>{satir(s[3:])}</h2>")
        elif s.strip() == "---": out.append("<hr>")
        elif s.startswith("> "): out.append(f'<p class="not">{satir(s[2:])}</p>')
        elif s.startswith("- "):
            if not liste: out.append("<ul>"); liste = True
            out.append(f"<li>{satir(s[2:])}</li>")
        else: out.append(f"<p>{satir(s)}</p>")
    if liste: out.append("</ul>")
    return "\n".join(out)

CSS = """@page{size:A4;margin:18mm 18mm}
body{font-family:-apple-system,'Helvetica Neue',Arial,sans-serif;font-size:11.5pt;line-height:1.55;color:#111}
h1{font-size:18pt;margin:0 0 10pt}h3{font-size:12pt;color:#2a6ab5;margin:16pt 0 6pt}.d{color:#e00000}h2{font-size:13pt;margin:16pt 0 4pt}
p{margin:0 0 7pt}.not{color:#555;font-size:10pt;margin:0 0 3pt}hr{border:0;border-top:1px solid #bbb;margin:12pt 0}
ul{padding-left:16pt;margin:4pt 0}li{margin-bottom:4pt;font-size:10.5pt;word-break:break-word}a{color:#1a4fa0}"""

def main():
    kaynak = Path(sys.argv[1])
    cikti = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("cikti") / (kaynak.stem + ".pdf")
    cikti.parent.mkdir(parents=True, exist_ok=True)
    doc = f'<!doctype html><html lang="tr"><meta charset="utf-8"><style>{CSS}</style><body>{md_html(kaynak.read_text(encoding="utf-8"))}</body></html>'
    with tempfile.TemporaryDirectory() as d:
        h = Path(d) / "brief.html"; h.write_text(doc, encoding="utf-8")
        subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                        f"--user-data-dir={d}/profil", f"--print-to-pdf={cikti.resolve()}", h.as_uri()],
                       check=True, capture_output=True, timeout=90)
    if not cikti.exists() or cikti.stat().st_size < 2000:
        sys.exit("PDF üretilemedi")
    print(cikti.resolve())

main()
