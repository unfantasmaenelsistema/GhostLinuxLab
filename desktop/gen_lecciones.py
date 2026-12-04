"""Genera overlay/web/src/apps/kali/lecciones/*.ts y practicas.ts: practicas guiadas de Linux con verificacion automatica.
Cada leccion: carpeta taller/ (la crea mk.py), LEEME con las tareas y verificar.py que comprueba el trabajo del alumno."""
import json, pathlib

root = pathlib.Path(__file__).parent
out = root / "overlay/web/src/apps/kali/lecciones"
out.mkdir(parents=True, exist_ok=True)

PRELUDE = '''import os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
T = os.path.join(D, "taller")
N = %d
P = os.path.expanduser("~/.ghostlab-progreso")
res = []

def chk(desc, ok, pista=""):
    res.append(bool(ok))
    print(("  [OK] " if ok else "  [  ] ") + desc + ("" if ok else "   -> " + pista))

def leer(p):
    try:
        return open(os.path.join(T, p), errors="replace").read()
    except Exception:
        return None

def kv(p):
    d = {}
    for l in (leer(p) or "").splitlines():
        if "=" in l:
            k, v = l.split("=", 1)
            d[k.strip()] = v.strip()
    return d

def sh(c):
    try:
        return subprocess.run(c, shell=True, capture_output=True, text=True, timeout=20, cwd=T).stdout
    except Exception:
        return ""

def fin():
    print()
    if all(res) and res:
        hechos = set(open(P).read().split()) if os.path.exists(P) else set()
        if "leccion%%d" %% N not in hechos:
            open(P, "a").write("leccion%%d\\n" %% N)
        print("LECCION SUPERADA (%%d/%%d tareas)" %% (sum(res), len(res)))
    else:
        print("Te faltan tareas: %%d/%%d hechas. Corrige y vuelve a ejecutar:  python3 verificar.py" %% (sum(res), len(res)))
    hechos = set(open(P).read().split()) if os.path.exists(P) else set()
    print("Lecciones superadas: %%d/%%d" %% (len([h for h in hechos if h.startswith("leccion")]), TOTAL))

TOTAL = %d
print("== Verificando la leccion %%d ==" %% N)
'''

L = []

L.append(dict(n=1, nombre="Leccion 1 · Ficheros y carpetas", desc="mkdir, cp, mv, rm, echo y redirecciones", icon="📁", colors=["#2563eb","#172554"],
 mk='''import os
t = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller")
os.makedirs(t, exist_ok=True)
open(os.path.join(t, "viejo.tmp"), "w").write("basura\\n")
''',
 intro=["Trabaja dentro de la carpeta taller/  ($ cd taller). Tareas:",
        "1) Crea la carpeta proyecto con tres subcarpetas: docs, src y backup   (pista: mkdir -p)",
        "2) Crea el fichero proyecto/docs/leeme.txt con el texto: hola ghost    (pista: echo 'hola ghost' > ...)",
        "3) Copia leeme.txt a proyecto/backup/leeme.bak                         (cp)",
        "4) Renombra proyecto/docs/leeme.txt a proyecto/docs/README.txt        (mv)",
        "5) Borra el fichero viejo.tmp                                          (rm)",
        "Comprueba tu trabajo cuando quieras:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''chk("carpetas proyecto/docs, src y backup", all(os.path.isdir(os.path.join(T, "proyecto", d)) for d in ("docs", "src", "backup")), "mkdir -p proyecto/docs proyecto/src proyecto/backup")
r = leer("proyecto/docs/README.txt")
chk("proyecto/docs/README.txt contiene 'hola ghost'", r is not None and "hola ghost" in r, "echo 'hola ghost' > proyecto/docs/leeme.txt y luego mv a README.txt")
chk("proyecto/docs/leeme.txt ya no existe (renombrado)", not os.path.exists(os.path.join(T, "proyecto/docs/leeme.txt")), "usa mv, no cp")
b = leer("proyecto/backup/leeme.bak")
chk("copia proyecto/backup/leeme.bak con el mismo texto", b is not None and "hola ghost" in b, "cp proyecto/docs/leeme.txt proyecto/backup/leeme.bak (antes de renombrar)")
chk("viejo.tmp borrado", not os.path.exists(os.path.join(T, "viejo.tmp")), "rm viejo.tmp")
'''))

L.append(dict(n=2, nombre="Leccion 2 · Permisos y usuarios", desc="chmod, chown, sudo, useradd, id", icon="🔐", colors=["#dc2626","#450a0a"],
 mk='''import os
t = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller")
os.makedirs(os.path.join(t, "compartido"), exist_ok=True)
for f, m in (("script.sh", 0o644), ("secreto.txt", 0o644)):
    p = os.path.join(t, f)
    if os.path.exists(p):
        os.chmod(p, 0o644)
    open(p, "w").write("#!/bin/sh\\necho hola desde el script\\n" if f == "script.sh" else "clave del wifi\\n")
    os.chmod(p, m)
os.chmod(os.path.join(t, "compartido"), 0o755)
''',
 intro=["Trabaja dentro de taller/. Mira los permisos con  $ ls -l",
        "1) Haz script.sh ejecutable para su dueno y ejecutalo con ./script.sh      (chmod u+x)",
        "2) Deja secreto.txt legible y escribible solo por su dueno (600)           (chmod 600)",
        "3) La carpeta compartido debe tener permisos 770                           (chmod 770)",
        "4) Crea un usuario llamado invitado con sudo                               (sudo useradd invitado)",
        "5) Haz que root sea el propietario de secreto.txt (con sudo)               (sudo chown root secreto.txt)",
        "Ayuda:  $ id   $ ls -l   $ man chmod",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''def modo(p):
    try:
        return os.stat(os.path.join(T, p)).st_mode & 0o777
    except Exception:
        return None
m = modo("script.sh")
chk("script.sh es ejecutable por su dueno", m is not None and m & 0o100, "chmod u+x script.sh")
chk("secreto.txt tiene permisos 600", modo("secreto.txt") == 0o600, "chmod 600 secreto.txt")
chk("compartido tiene permisos 770", modo("compartido") == 0o770, "chmod 770 compartido")
chk("existe el usuario invitado", "invitado:" in sh("getent passwd invitado"), "sudo useradd invitado")
try:
    uid = os.stat(os.path.join(T, "secreto.txt")).st_uid
except Exception:
    uid = None
chk("secreto.txt pertenece a root", uid == 0, "sudo chown root secreto.txt")
'''))

L.append(dict(n=3, nombre="Leccion 3 · Procesos", desc="ps, kill, jobs, segundo plano", icon="⚙", colors=["#ca8a04","#422006"],
 mk='''import os
os.makedirs(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller"), exist_ok=True)
''',
 intro=["Trabaja dentro de taller/. Tareas:",
        "1) Lanza un proceso en segundo plano:  $ sleep 300 &   y guarda su PID en el fichero pid.txt",
        "   (pista: el PID de la ultima orden en segundo plano es  $!   ->   echo $! > pid.txt)",
        "2) Comprueba que esta vivo:   $ ps -p $(cat pid.txt)      Luego matalo:   $ kill $(cat pid.txt)",
        "3) Escribe en estado.txt la palabra ok cuando lo hayas matado:   $ echo ok > estado.txt",
        "4) Guarda en procesos.txt cuantos procesos hay ahora en el sistema:   $ ps aux | wc -l > procesos.txt",
        "Ayuda:  $ ps aux   $ top (q para salir)   $ jobs   $ man kill",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''pid = (leer("pid.txt") or "").strip()
chk("pid.txt contiene un numero (el PID)", pid.isdigit(), "sleep 300 & echo $! > pid.txt")
muerto = pid.isdigit() and not os.path.exists("/proc/" + pid)
chk("ese proceso ya no existe (lo mataste)", muerto, "kill $(cat pid.txt)")
chk("estado.txt dice ok", (leer("estado.txt") or "").strip() == "ok", "echo ok > estado.txt")
p = (leer("procesos.txt") or "").strip()
real = len(os.listdir("/proc")) and sum(1 for x in os.listdir("/proc") if x.isdigit())
chk("procesos.txt tiene un numero parecido al real", p.isdigit() and abs(int(p) - real) <= 40, "ps aux | wc -l > procesos.txt")
'''))

L.append(dict(n=4, nombre="Leccion 4 · Texto: grep, sort, awk", desc="Analiza un CSV y un log con la linea de comandos", icon="📊", colors=["#16a34a","#052e16"],
 mk='''import os, random
t = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller")
os.makedirs(t, exist_ok=True)
r = random.Random(4)
prods = ["teclado", "raton", "monitor", "cable", "altavoz"]
rows = ["fecha,producto,unidades,precio"]
for i in range(40):
    rows.append("2026-11-%02d,%s,%d,%d" % (1 + i % 28, r.choice(prods), r.randint(1, 9), r.randint(5, 90)))
open(os.path.join(t, "ventas.csv"), "w").write("\\n".join(rows) + "\\n")
lv = []
for i in range(120):
    lv.append("12:%02d:%02d %s %s" % (i // 60, i % 60, r.choice(["INFO", "INFO", "INFO", "WARN", "ERROR"]), r.choice(["login", "pago", "envio", "stock"])))
open(os.path.join(t, "app.log"), "w").write("\\n".join(lv) + "\\n")
if not os.path.exists(os.path.join(t, "respuestas.txt")):
    open(os.path.join(t, "respuestas.txt"), "w").write("lineas=\\nunidades_totales=\\nproducto_top=\\nerrores=\\n")
''',
 intro=["En taller/ hay ventas.csv (fecha,producto,unidades,precio) y app.log. Rellena respuestas.txt (formato clave=valor):",
        "1) lineas=            cuantas lineas de datos tiene ventas.csv (sin contar la cabecera)    (wc -l, tail -n +2)",
        "2) unidades_totales=  suma de la columna 'unidades'                                         (awk -F, ...)",
        "3) producto_top=      el producto con mas unidades vendidas en total",
        "4) errores=           cuantas lineas ERROR hay en app.log                                   (grep -c)",
        "Pistas:  $ awk -F, 'NR>1 {s+=$3} END {print s}' ventas.csv",
        "         $ awk -F, 'NR>1 {u[$2]+=$3} END {for (p in u) print u[p], p}' ventas.csv | sort -rn | head -1",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''import csv
rows = list(csv.DictReader(open(os.path.join(T, "ventas.csv"))))
tot = sum(int(r["unidades"]) for r in rows)
por = {}
for r in rows:
    por[r["producto"]] = por.get(r["producto"], 0) + int(r["unidades"])
top = max(por, key=por.get)
err = sum(1 for l in open(os.path.join(T, "app.log")) if " ERROR " in l)
a = kv("respuestas.txt")
chk("lineas correcto", a.get("lineas") == str(len(rows)), "wc -l ventas.csv y resta la cabecera")
chk("unidades_totales correcto", a.get("unidades_totales") == str(tot), "awk -F, 'NR>1 {s+=$3} END {print s}' ventas.csv")
chk("producto_top correcto", a.get("producto_top") == top, "suma unidades por producto y ordena")
chk("errores correcto", a.get("errores") == str(err), "grep -c ERROR app.log")
'''))

L.append(dict(n=5, nombre="Leccion 5 · Red local", desc="ss, ip, curl, ncat contra un servicio local", icon="🌐", colors=["#0284c7","#082f49"],
 mk='''import os
os.makedirs(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller"), exist_ok=True)
''',
 server='''import socketserver, random
from http.server import BaseHTTPRequestHandler, HTTPServer
import os
D = os.path.dirname(os.path.abspath(__file__))
TOKEN = "GHOST-%d" % random.randint(10000, 99999)
open(os.path.join(D, "token"), "w").write(TOKEN)
class H(BaseHTTPRequestHandler):
    def do_GET(self):
        b = ("hola desde el servicio local. token=%s\\n" % TOKEN).encode()
        self.send_response(200); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def log_message(self, *a): pass
HTTPServer(("127.0.0.1", 8090), H).serve_forever()
''', port=8090,
 intro=["Hay un servicio web escondido en esta maquina. Trabaja en taller/ y rellena respuestas.txt (clave=valor):",
        "1) puerto=     en que puerto escucha el servicio (entre 8000 y 8999)       ($ ss -ltn   o   nmap -sT -p 8000-8999 localhost)",
        "2) token=      el token que devuelve ese servicio al hacer una peticion       ($ curl -s localhost:<puerto>)",
        "3) ip_lo=      la direccion IPv4 de la interfaz lo (loopback)                  ($ ip -4 addr show lo)",
        "4) hostname=   el nombre de esta maquina                                       ($ hostname)",
        "Ayuda:  $ ss -ltn   $ man ss   $ curl -v ...",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''tok = open(os.path.join(D, ".srv", "token")).read().strip() if os.path.exists(os.path.join(D, ".srv", "token")) else ""
a = kv("respuestas.txt")
chk("puerto correcto (8090)", a.get("puerto") == "8090", "ss -ltn muestra el puerto en LISTEN")
chk("token correcto", tok != "" and a.get("token") == tok, "curl -s localhost:8090")
chk("ip_lo correcto", a.get("ip_lo") == "127.0.0.1", "ip -4 addr show lo")
chk("hostname correcto", a.get("hostname") == sh("hostname").strip(), "hostname")
'''))

L.append(dict(n=6, nombre="Leccion 6 · Scripts de bash", desc="variables, argumentos, if y for", icon="📝", colors=["#7c3aed","#2e1065"],
 mk='''import os
os.makedirs(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller"), exist_ok=True)
''',
 intro=["Escribe tres scripts en taller/ (con nano o vi; empiezan por  #!/bin/bash ):",
        "1) hola.sh     imprime  Hola, <nombre>   usando el primer argumento ($1).    Ej: bash hola.sh Ana  ->  Hola, Ana",
        "2) suma.sh     imprime la suma de sus dos argumentos ($1 y $2).               Ej: bash suma.sh 3 4  ->  7   (usa $(( )))",
        "3) pares.sh    imprime los numeros pares de 1 a N (uno por linea).            Ej: bash pares.sh 10 -> 2 4 6 8 10 (for + if)",
        "Pista:  for i in $(seq 1 $1); do if [ $((i % 2)) -eq 0 ]; then echo $i; fi; done",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''def run(s, *args):
    return subprocess.run(["bash", os.path.join(T, s)] + list(args), capture_output=True, text=True, timeout=10).stdout.strip() if os.path.exists(os.path.join(T, s)) else ""
chk("hola.sh imprime 'Hola, Ana'", run("hola.sh", "Ana") == "Hola, Ana", "echo \\"Hola, $1\\"")
chk("hola.sh funciona con otro nombre (Luis)", run("hola.sh", "Luis") == "Hola, Luis", "usa $1, no un nombre fijo")
chk("suma.sh 3 4 imprime 7", run("suma.sh", "3", "4") == "7", "echo $(($1 + $2))")
chk("suma.sh 10 25 imprime 35", run("suma.sh", "10", "25") == "35", "usa $1 y $2")
chk("pares.sh 10 imprime 2 4 6 8 10", run("pares.sh", "10").split() == ["2", "4", "6", "8", "10"], "for + if con % 2")
chk("pares.sh 7 imprime 2 4 6", run("pares.sh", "7").split() == ["2", "4", "6"], "el limite es $1")
'''))

L.append(dict(n=7, nombre="Leccion 7 · Sistema y disco", desc="uname, nproc, df, du, find, /proc", icon="💽", colors=["#0d9488","#042f2e"],
 mk='''import os, random
t = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller")
d = os.path.join(t, "datos")
os.makedirs(d, exist_ok=True)
r = random.Random(7)
tam = {"a.dat": 3000, "informe.bin": 91000, "notas.txt": 1200, "copia.old": 40000, "x.log": 7000}
for f, s in tam.items():
    open(os.path.join(d, f), "wb").write(bytes(r.randrange(256) for _ in range(s)))
''',
 intro=["Conoce tu sistema. Trabaja en taller/ y rellena respuestas.txt (clave=valor):",
        "1) kernel=         la version del kernel                         ($ uname -r)",
        "2) cpus=           cuantas CPU tiene                              ($ nproc)",
        "3) usuario=        con que usuario estas                          ($ whoami)",
        "4) mayor=          el fichero mas grande de la carpeta datos/     ($ ls -lS datos   o   du -a datos | sort -n)",
        "5) memoria_mb=     la memoria total aproximada en MB              ($ free -m)  (vale +-300)",
        "Ayuda:  $ df -h   $ du -sh datos   $ cat /proc/cpuinfo | head   $ man free",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''a = kv("respuestas.txt")
chk("kernel correcto", a.get("kernel") == sh("uname -r").strip(), "uname -r")
chk("cpus correcto", a.get("cpus") == sh("nproc").strip(), "nproc")
chk("usuario correcto", a.get("usuario") == sh("whoami").strip(), "whoami")
chk("mayor correcto", a.get("mayor") in ("informe.bin", "datos/informe.bin"), "ls -lS datos | head")
try:
    mem = int([l for l in open("/proc/meminfo") if l.startswith("MemTotal")][0].split()[1]) // 1024
except Exception:
    mem = 0
mm = a.get("memoria_mb", "")
chk("memoria_mb aproximada", mm.isdigit() and abs(int(mm) - mem) <= 300, "free -m (columna total)")
'''))

L.append(dict(n=8, nombre="Leccion 8 · Archivos comprimidos", desc="tar, gzip, zip: empaquetar y restaurar", icon="🗜", colors=["#b45309","#451a03"],
 mk='''import os
t = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller")
d = os.path.join(t, "documentos")
os.makedirs(d, exist_ok=True)
for i in range(1, 5):
    open(os.path.join(d, "doc%d.txt" % i), "w").write("contenido del documento %d\\n" % i * 20)
''',
 intro=["En taller/ hay una carpeta documentos/ con 4 ficheros. Practica con archivos comprimidos:",
        "1) Crea copia.tar.gz con toda la carpeta documentos/             ($ tar czf copia.tar.gz documentos)",
        "2) Crea restaurado/ y extrae ahi la copia                        ($ mkdir restaurado; tar xzf copia.tar.gz -C restaurado)",
        "3) Crea docs.zip con la carpeta documentos/                      ($ zip -r docs.zip documentos)",
        "4) Comprime el fichero documentos/doc1.txt con gzip dejando una copia: doc1.txt.gz en taller/",
        "                                                                 ($ gzip -c documentos/doc1.txt > doc1.txt.gz)",
        "Ayuda:  $ tar tzf copia.tar.gz (lista)   $ unzip -l docs.zip   $ man tar",
        "Comprueba:  $ python3 verificar.py   (desde fuera de taller/)"],
 ver='''import tarfile, zipfile, gzip
def ok_tar():
    try:
        n = tarfile.open(os.path.join(T, "copia.tar.gz")).getnames()
        return sum(1 for x in n if x.endswith(".txt")) == 4
    except Exception:
        return False
chk("copia.tar.gz contiene los 4 documentos", ok_tar(), "tar czf copia.tar.gz documentos")
chk("restaurado/ tiene los 4 documentos extraidos", sum(1 for r, d, f in os.walk(os.path.join(T, "restaurado")) for x in f if x.endswith(".txt")) == 4, "tar xzf copia.tar.gz -C restaurado")
def ok_zip():
    try:
        return sum(1 for x in zipfile.ZipFile(os.path.join(T, "docs.zip")).namelist() if x.endswith(".txt")) == 4
    except Exception:
        return False
chk("docs.zip contiene los 4 documentos", ok_zip(), "zip -r docs.zip documentos")
def ok_gz():
    try:
        return gzip.open(os.path.join(T, "doc1.txt.gz")).read() == open(os.path.join(T, "documentos", "doc1.txt"), "rb").read()
    except Exception:
        return False
chk("doc1.txt.gz es doc1.txt comprimido (y el original sigue)", ok_gz(), "gzip -c documentos/doc1.txt > doc1.txt.gz")
'''))

def ts(s): return json.dumps(s, ensure_ascii=False)
TOTAL = len(L)
for r in L:
    n = r["n"]
    files = {".srv/mk.py": r["mk"], "verificar.py": PRELUDE % (n, TOTAL) + r["ver"] + "fin()\n"}
    pre = ['python3 "$PWD/.srv/mk.py"']
    if r.get("server"):
        files[".srv/server.py"] = r["server"]
        pre += ['pkill -f "kali-leccion%d/.srv/server" || true' % n,
                'nohup python3 "$PWD/.srv/server.py" >/dev/null 2>&1 &',
                'for i in $(seq 1 80); do ss -ltn | grep -q ":%d " && break; sleep 0.25; done' % r["port"]]
    intro = r["intro"]
    body = f'''// SPDX-License-Identifier: MIT
// Ghost Academy: practica guiada {n} (generado por desktop/gen_lecciones.py).
import {{ tool }} from "../_tool.ts";

export default tool({{
	id: "leccion{n}",
	title: {ts(r["nombre"])},
	desc: {ts(r["desc"])},
	icon: {ts(r["icon"])},
	colors: {json.dumps(r["colors"])},
	pre: {json.dumps(pre, ensure_ascii=False)},
	intro: {json.dumps(intro, ensure_ascii=False)},
	files: {json.dumps(files, ensure_ascii=False)},
}});
'''
    (out / f"leccion{n}.ts").write_text(body, encoding="utf-8")

(out.parent / "practicas.ts").write_text('''// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Practicas" (lecciones guiadas de Linux con verificacion automatica).
import { defineGroup } from "../types.ts";
''' + "".join(f'import leccion{r["n"]} from "./lecciones/leccion{r["n"]}.ts";\n' for r in L) + '''
export default defineGroup({
	id: "practicas", title: "Prácticas", desc: "%d lecciones guiadas de Linux con verificación automática",
	// Un libro abierto.
	icon: { svg: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 6.5C10.3 5 7.9 4.5 3.5 4.5v14c4.4 0 6.8.5 8.5 2 1.7-1.5 4.1-2 8.5-2v-14c-4.4 0-6.8.5-8.5 2ZM12 6.5v14"/>' },
	colors: ["#3b82f6", "#172554"],
}, [''' % TOTAL + ", ".join(f"leccion{r['n']}" for r in L) + "]);\n", encoding="utf-8")
print("ok", TOTAL)
