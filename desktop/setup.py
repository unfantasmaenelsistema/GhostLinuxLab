"""Prepara el escritorio GhostLinux Lab: clona unkernel (tag fijo), aplica nuestra capa y deja listo el dev server.

  python desktop/setup.py      clona (si falta), copia overlay/ encima e instala dependencias con pnpm
  node desktop/dev.mjs         dev server en http://127.0.0.1:8101 (kernel del paquete npm + nuestras imagenes)

Requisitos: git, Node 24, pnpm, y haber ejecutado `npm install` en la raiz del repo (para unkernel.wasm)
y copiado las imagenes a site/distros/ (alpine, debian, kali .erofs).
"""
import hashlib, json, os, pathlib, shutil, subprocess, sys

here = pathlib.Path(__file__).parent
root = here.parent
src = here / "_src"                      # no va a git
TAG = "v0.3.0-261202-b033dc7"            # debe coincidir con la version de unkernel de package.json


def run(*a, cwd=None):
    print("$", " ".join(a))
    subprocess.run(a, cwd=cwd, check=True, shell=(os.name == "nt"))


if not src.exists():
    run("git", "clone", "--depth", "1", "--branch", TAG, "https://github.com/pithings/unkernel.git", str(src))
shutil.copytree(here / "overlay", src, dirs_exist_ok=True)
print("capa Ghost aplicada")
run("pnpm", "install", cwd=src)

# distros.json con las tres imagenes (alpine y debian vienen en la cache de unkernel; kali es nuestra)
out = here / "_distros"
out.mkdir(exist_ok=True)
dist = root / "site" / "distros"
for f in dist.glob("*.erofs"):
    shutil.copy2(f, out / f.name)
cache = next(pathlib.Path.home().glob(".cache/unkernel/*/distros.json"), None)
idx = json.loads(cache.read_text()) if cache else {"abi": 4, "base": "base-6db7b6735e907f23", "distros": []}
idx["distros"] = [d for d in idx["distros"] if d["name"] != "kali"]
kali = out / "kali.erofs"
if kali.exists():
    h = hashlib.sha256()
    with kali.open("rb") as fh:
        for c in iter(lambda: fh.read(1 << 20), b""):
            h.update(c)
    idx["distros"].append({"name": "kali", "file": "kali.erofs", "size": kali.stat().st_size, "sha256": h.hexdigest(), "image": "kali-ghost"})
(out / "distros.json").write_text(json.dumps(idx, indent=1))
print("listo: node desktop/dev.mjs")
