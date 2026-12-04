"""Genera site/index.html a partir de src/index.template.html (inserta el logo en base64)."""
import base64, pathlib
root = pathlib.Path(__file__).parent
logo = base64.b64encode((root.parent / "icono.png").read_bytes()).decode()
html = (root / "src" / "index.template.html").read_text(encoding="utf-8").replace("__LOGO__", logo)
(root / "site" / "index.html").write_text(html, encoding="utf-8")
print("ok", len(html))
