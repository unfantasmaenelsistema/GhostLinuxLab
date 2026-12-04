"""Genera un ZIP para subir al hosting con solo lo que ha cambiado desde el ultimo despliegue.

  python deploy.py          ZIP con los ficheros nuevos o modificados (y lista de borrados)
  python deploy.py --all    ZIP con todo el sitio (primera subida)
  python deploy.py --done   marca el ultimo ZIP como subido (guarda el estado)

El ZIP queda en ../_subir_academy y se descomprime en la RAIZ de la academia:
los ficheros caen en 11_Recursos/Cursos/GhostLinux/lab/ (donde va index.html).
El estado (.deploy-state.json) no se sube a git: es la copia local de lo que hay en el hosting.
"""
import hashlib, json, pathlib, subprocess, sys, time, zipfile

root = pathlib.Path(__file__).parent
site = root / "site"
dist = root / "dist"
# Ruta dentro de la raiz de la academia (el ZIP se descomprime en la raiz, como los de los demas cursos)
PREFIX = "11_Recursos/Cursos/GhostLinux/lab/"
out_dir = root.parent / "_subir_academy"
state_file = root / ".deploy-state.json"
pending_file = dist / "pending-state.json"


def sha(p: pathlib.Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def scan() -> dict:
    out = {}
    for p in sorted(site.rglob("*")):
        if p.is_file():
            rel = p.relative_to(site).as_posix()
            if not rel.isascii() or " " in rel:
                sys.exit(f"nombre no valido para el hosting (solo ASCII y sin espacios): {rel}")
            out[rel] = sha(p)
    return out


def main():
    if "--done" in sys.argv:
        if not pending_file.exists():
            sys.exit("no hay ZIP pendiente de marcar")
        state_file.write_text(pending_file.read_text())
        pending_file.unlink()
        print("estado guardado: el hosting se considera al dia")
        return

    subprocess.run([sys.executable, str(root / "build.py")], check=True)
    now = scan()
    old = {} if "--all" in sys.argv or not state_file.exists() else json.loads(state_file.read_text())
    changed = [r for r, h in now.items() if old.get(r) != h]
    gone = [r for r in old if r not in now]
    if not changed and not gone:
        print("nada que subir: el hosting ya esta al dia")
        return

    dist.mkdir(exist_ok=True)
    out_dir.mkdir(exist_ok=True)
    name = out_dir / f"ghostlinuxlab-{time.strftime('%Y%m%d-%H%M')}{'-completo' if not old else ''}.zip"
    with zipfile.ZipFile(name, "w") as z:
        for rel in changed:
            heavy = rel.endswith((".erofs", ".wasm"))
            z.write(site / rel, PREFIX + rel, compress_type=zipfile.ZIP_STORED if heavy else zipfile.ZIP_DEFLATED)
        if gone:
            z.writestr("_BORRAR_DEL_HOSTING.txt", "\n".join(PREFIX + g for g in gone) + "\n")
    pending_file.write_text(json.dumps(now, indent=1))
    print(f"ZIP: {name}  ({name.stat().st_size / 1e6:.1f} MB)")
    for r in changed:
        print("  +", r)
    for r in gone:
        print("  - (borrar)", r)
    print("Sube y descomprime en la carpeta del hosting; despues: python deploy.py --done")


main()
