"""Genera overlay/web/src/apps/kali/retos/*.ts (y retos.ts) a partir de retos/*.py y de las definiciones de aqui."""
import base64, hashlib, json, pathlib, random

root = pathlib.Path(__file__).parent
out = root / "overlay/web/src/apps/kali/retos"
out.mkdir(parents=True, exist_ok=True)

COMPROBAR = '''import hashlib, os, sys
H = "%s"
N = %d
TOTAL = %d
P = os.path.expanduser("~/.ghostlab-progreso")

def hechos():
    return sorted(set(open(P).read().split())) if os.path.exists(P) else []

def resumen():
    h = [x for x in hechos() if x.startswith("reto")]
    print("Progreso: %%d/%%d retos superados (%%s)" %% (len(h), TOTAL, ", ".join(h) or "ninguno"))

f = " ".join(sys.argv[1:]).strip()
if not f:
    print("Uso: python3 comprobar.py 'GLL{...}'")
    resumen()
elif hashlib.sha256(f.encode()).hexdigest() == H:
    if "reto%%d" %% N not in hechos():
        open(P, "a").write("reto%%d\\n" %% N)
    print("CORRECTO. Reto superado.")
    resumen()
else:
    print("No es esa. Sigue buscando.")
'''

PASS = ["123456","password","12345678","qwerty","abc123","monkey","letmein","trustno1","dragon","baseball","iloveyou","master","sunshine","ashley","bailey","passw0rd","shadow","123123","654321","superman","qazwsx","michael","football","welcome","jesus","ninja","mustang","password1","admin","admin123","root","toor","princess","azerty","hola1234","contrasena","123456789","1234567","111111","000000","freedom","whatever","starwars","hunter","charlie","696969","batman","access","flower","hello","cheese","lovely","jordan","pepper","zaq12wsx","love","dragon2020","summer","ghost","fantasma","kali","linux","secret","changeme","default","guest","login","pass","test","qwerty123","letmein1","maria","carlos","alicante","madrid"]

# Reto 8: diccionario y hashes
DICC = PASS + ["fantasma99","primavera","verano2021","futbol","barcelona","real madrid","estrella","luna123","cerveza","paella","playa","sevilla","valencia","tortuga","mariposa","chocolate","naranja","limon","pelota","guitarra","amigos","familia","trabajo","oficina","servidor","teclado","raton","pantalla","internet","wifi1234","router","claveSegura","Ghost2024","kali2024","hackme","pentest","nmap123","hydra","sqlmap","metasploit","wireshark","burpsuite"]
USERS8 = {"ana": "primavera", "luis": "futbol", "admin": "fantasma99"}
HASHES8 = "\n".join("%s:%s" % (u, hashlib.md5(p.encode()).hexdigest()) for u, p in USERS8.items()) + "\n"

# Reto 7: registro de autenticacion con un ataque de fuerza bruta
def make_log():
    rnd = random.Random(2026)
    lines = []
    users = ["root", "admin", "test", "oracle", "deploy", "ubuntu", "postgres", "ftp", "git", "pi"]
    atk, decoy = "203.0.113.77", "198.51.100.23"
    ev = []
    t = 0
    def stamp(sec):
        h, m, s = (sec // 3600) % 24, (sec // 60) % 60, sec % 60
        return "Dec  3 %02d:%02d:%02d" % (h, m, s)
    for i in range(60):
        ev.append((rnd.randint(8 * 3600, 20 * 3600), "Accepted publickey for %s from 10.0.0.%d port %d ssh2" % (rnd.choice(["maria", "carlos", "ana"]), rnd.randint(5, 40), rnd.randint(40000, 60000))))
    for i in range(35):
        ev.append((rnd.randint(0, 86399), "Failed password for %s from 192.0.2.%d port %d ssh2" % (rnd.choice(users), rnd.randint(1, 200), rnd.randint(40000, 60000))))
    base = 2 * 3600 + 14 * 60
    for i in range(187):
        u = rnd.choice(users)
        pre = "invalid user " if u in ("test", "oracle", "ftp", "git", "pi") else ""
        ev.append((base + i * 2, "Failed password for %s%s from %s port %d ssh2" % (pre, u, atk, rnd.randint(40000, 60000))))
    ev.append((base + 187 * 2 + 3, "Accepted password for deploy from %s port %d ssh2" % (atk, 51234)))
    ev.append((base + 187 * 2 + 40, "pam_unix(sudo:session): session opened for user root by deploy(uid=1002)"))
    for i in range(61):
        ev.append((5 * 3600 + i * 3, "Failed password for %s from %s port %d ssh2" % (rnd.choice(users), decoy, rnd.randint(40000, 60000))))
    ev.sort()
    return "\n".join("%s srv sshd[%d]: %s" % (stamp(t), 1000 + i, m) for i, (t, m) in enumerate(ev)) + "\n"

RETOS = [
 dict(n=1, nombre="Reto 1 · Reconocimiento", desc="Encuentra el servicio escondido en un puerto raro", icon="🛰", colors=["#0ea5e9","#082f49"],
      flag="GLL{puerto_escondido_31337}", server=True, port=31337,
      intro=["Hay varios servicios escuchando en esta maquina (localhost). Uno de ellos guarda la bandera.",
             "1) Descubre los puertos abiertos (tarda 1-2 s):   $ nmap -sT -p- localhost",
             "2) Mira el 'banner' de cada puerto abierto:       $ ncat localhost <puerto>",
             "   (Ctrl-C para salir si se queda esperando)",
             "Pista: los puertos 'raros' (altos, sin servicio conocido) suelen ser los interesantes.",
             "Nota: -sV (detectar version) es muy lento en esta maquina emulada; usa ncat."]),
 dict(n=2, nombre="Reto 2 · Web oculta", desc="Descubre directorios que no estan enlazados (puerto 8081)", icon="🕸", colors=["#7c3aed","#2e1065"],
      flag="GLL{robots_no_es_un_escudo}", server=True, port=8081, extra={"palabras.txt":"admin\nlogin\nprivado\nbackup\nimages\ncss\njs\nuploads\nconfig\ntest\ndev\nold\nbin\nweb\nsecret\ntmp\n"},
      intro=["Una web interna en http://localhost:8081 esconde un fichero con la bandera.",
             "1) Mira lo que ve cualquiera:        $ curl -s localhost:8081/ ; curl -s localhost:8081/robots.txt",
             "2) Busca rutas ocultas:              $ gobuster dir -u http://localhost:8081 -w palabras.txt",
             "   o con ffuf:                       $ ffuf -u http://localhost:8081/FUZZ -w palabras.txt",
             "3) Explora lo que encuentres con curl hasta dar con la bandera."]),
 dict(n=3, nombre="Reto 3 · Inyeccion SQL", desc="Saca datos de la base de datos de una tienda (puerto 8082)", icon="💉", colors=["#dc2626","#450a0a"],
      flag="GLL{comillas_que_abren_puertas}", server=True, port=8082,
      intro=["La tienda http://localhost:8082 consulta una base de datos con el parametro id. En otra tabla hay una bandera.",
             "1) Mira el comportamiento normal:    $ curl -s 'localhost:8082/producto?id=1'",
             "2) Rompe la consulta con una comilla: $ curl -s \"localhost:8082/producto?id=1'\"",
             "3) A mano (UNION) o automatico:      $ sqlmap -u 'http://localhost:8082/producto?id=1' --batch --technique=U --dump -T secretos",
             "   (con --technique=U va mucho mas rapido; sin el, sqlmap puede tardar 1-2 min en esta maquina)",
             "Pista: la base es SQLite y la tabla con la bandera no es la de productos."]),
 dict(n=4, nombre="Reto 4 · Fuerza bruta", desc="Averigua la clave del panel de administracion (puerto 8083)", icon="🔑", colors=["#be123c","#4c0519"],
      flag="GLL{contrasena_de_diccionario}", server=True, port=8083, extra={"pass.txt":"\n".join(PASS)+"\n"},
      intro=["El panel http://localhost:8083 tiene el usuario admin. Su clave esta en una lista de contrasenas comunes (pass.txt).",
             "1) Mira el formulario:               $ curl -s localhost:8083",
             "2) Ataca con hydra:",
             "$ hydra -l admin -P pass.txt -s 8083 127.0.0.1 http-post-form \"/login:usuario=^USER^&clave=^PASS^:F=incorrectas\"",
             "3) Entra con la clave encontrada y lee la bandera."]),
 dict(n=5, nombre="Reto 5 · Protocolo con netcat", desc="Resuelve 3 rondas de decodificacion (puerto 9001)", icon="📡", colors=["#059669","#022c22"],
      flag="GLL{base64_no_es_cifrado}", server=True, port=9001,
      intro=["El servicio localhost:9001 te pide decodificar tres mensajes seguidos (base64, hexadecimal, al reves).",
             "Cada vez cambia la palabra. Tienes 90 s.",
             "1) A mano:                           $ ncat localhost 9001",
             "   (usa: echo 'xxxx' | base64 -d   y   echo 'xxxx' | xxd -r -p)",
             "2) Reto extra: automatizalo con un script de Python usando socket y base64."]),
 dict(n=6, nombre="Reto 6 · Buscar en el sistema", desc="find, grep y permisos: localiza un fichero escondido", icon="📂", colors=["#d97706","#451a03"],
      flag="GLL{find_grep_y_chmod}", setup="mk.py",
      intro=["La carpeta oficina/ de la empresa guarda cientos de ficheros. En uno hay una 'clave:' que es la bandera.",
             "1) Mira la estructura:               $ tree -a oficina | head -40",
             "2) Busca por texto en todo el arbol: $ grep -r 'GLL{' oficina",
             "3) Si algo da 'Permission denied', mira los permisos ($ ls -la) y cambialos ($ chmod u+r fichero).",
             "Pista: los ficheros y carpetas que empiezan por punto estan ocultos; usa ls -a / find -name '.*'."]),
 dict(n=7, nombre="Reto 7 · Analisis de logs", desc="Descubre quien ataco el servidor y por donde entro", icon="📜", colors=["#0891b2","#083344"],
      flag="GLL{203.0.113.77_deploy}", extra={"auth.log": make_log()},
      intro=["auth.log es el registro de SSH de un servidor. Alguien hizo fuerza bruta y acabo entrando.",
             "Tu bandera es:  GLL{<IP del atacante>_<usuario con el que entro>}",
             "1) Cuenta los fallos por IP:         $ grep Failed auth.log | grep -oE 'from [0-9.]+' | sort | uniq -c | sort -rn | head",
             "2) Ojo: hay mas de una IP con muchos fallos. El atacante es el que ENTRO:",
             "                                     $ grep Accepted auth.log | grep -v publickey",
             "Herramientas utiles: grep, awk, sort, uniq, cut, head, tail."]),
 dict(n=8, nombre="Reto 8 · Contrasenas y hashes", desc="Craquea un hash MD5 con un diccionario", icon="#️⃣", colors=["#9333ea","#3b0764"],
      flag="GLL{fantasma99}", extra={"hashes.txt": HASHES8, "diccionario.txt": "\n".join(DICC) + "\n"},
      intro=["hashes.txt contiene los hashes MD5 de tres usuarios. La bandera es GLL{<clave de admin>}.",
             "1) Mira el fichero:                  $ cat hashes.txt",
             "2) Con John the Ripper:              $ john --format=raw-md5 --wordlist=diccionario.txt hashes.txt",
             "                                     $ john --show --format=raw-md5 hashes.txt",
             "3) O en Python (reto extra): recorre diccionario.txt y compara hashlib.md5(palabra.encode()).hexdigest().",
             "Identifica un hash desconocido con:  $ hashid <hash>"]),
 dict(n=9, nombre="Reto 9 · Archivo sospechoso", desc="Analisis forense basico: file, strings, xxd, base64", icon="🧬", colors=["#475569","#0f172a"],
      flag="GLL{strings_no_miente}", setup="mk.py",
      intro=["Han encontrado descarga.dat en un equipo. Parece una imagen, pero esconde algo.",
             "1) Que es en realidad:               $ file descarga.dat",
             "2) Texto legible dentro:             $ strings descarga.dat",
             "3) Mira los bytes:                   $ xxd descarga.dat | head",
             "4) Si algo parece base64, decodificalo: $ echo '...' | base64 -d"]),

 dict(n=10, nombre="Reto 10 · Escalada de privilegios", desc="Pasa de usuario limitado a root con sudo mal configurado", icon="⬆️", colors=["#b91c1c","#1c1917"],
      flag="GLL{sudo_find_es_root}", pre=["sudo sh -c 'id invitado >/dev/null 2>&1 || useradd -m -s /bin/bash invitado; echo invitado:invitado | chpasswd; echo \"invitado ALL=(root) NOPASSWD: /usr/bin/find\" > /etc/sudoers.d/invitado; chmod 440 /etc/sudoers.d/invitado; echo \"Bandera: GLL{sudo_find_es_root}\" > /root/flag.txt; chmod 600 /root/flag.txt'"],
      intro=["Se ha creado el usuario 'invitado' (clave: invitado), sin privilegios. En /root/flag.txt esta la bandera.",
             "Tu usuario normal ya es administrador; el reto es hacerlo COMO invitado, como haria un atacante:",
             "1) Cambia de usuario:                $ su - invitado",
             "2) Que puede ejecutar con sudo?:     $ sudo -l",
             "3) Ese programa permite ejecutar comandos... busca 'find -exec' (GTFOBins):",
             "                                     $ sudo find /root -name flag.txt -exec cat {} \\;",
             "Leccion: dar sudo a un programa que ejecuta otros programas equivale a dar root.",
             "Cuando termines escribe 'exit' para volver a tu usuario y ejecuta comprobar.py."]),
 dict(n=11, nombre="Reto 11 · ZIP con clave", desc="Rompe la clave de un ZIP con un diccionario", icon="🗜", colors=["#ca8a04","#422006"],
      flag="GLL{zip_cae_con_diccionario}", setup="mk.py", extra={"pass.txt": "\n".join(PASS) + "\n"},
      intro=["secreto.zip esta protegido con contrasena. Dentro hay una nota con la bandera.",
             "1) Mira que es:                      $ file secreto.zip ; unzip -l secreto.zip",
             "2) Ataque de diccionario:            $ fcrackzip -u -D -p pass.txt secreto.zip",
             "3) Abrelo con la clave:              $ unzip -P <clave> secreto.zip && cat nota.txt",
             "Alternativa con John:                $ zip2john secreto.zip > h.txt ; john --wordlist=pass.txt h.txt"]),
 dict(n=12, nombre="Reto 12 · Cookie manipulable", desc="Entra al panel admin cambiando tu cookie (puerto 8084)", icon="🍪", colors=["#c2410c","#431407"],
      flag="GLL{cookies_en_el_cliente_no_se_confian}", server=True, port=8084,
      intro=["La intranet http://localhost:8084 guarda tu rol en una cookie. /admin solo deja pasar a administradores.",
             "1) Mira la cookie que te dan:        $ curl -si localhost:8084/ | grep -i set-cookie",
             "2) Intenta entrar:                   $ curl -s localhost:8084/admin",
             "3) La cookie parece base64: decodificala ($ echo '...' | base64 -d), cambia el rol y vuelve a codificar:",
             "                                     $ curl -s -H \"Cookie: rol=$(echo -n admin | base64)\" localhost:8084/admin"]),
 dict(n=13, nombre="Reto 13 · Path traversal", desc="Lee ficheros fuera de la carpeta publica (puerto 8085)", icon="📁", colors=["#0d9488","#042f2e"],
      flag="GLL{path_traversal_clasico}", server=True, port=8085,
      intro=["El visor http://localhost:8085/ver?f=info.txt lee ficheros de la carpeta 'publico'. La bandera esta en la carpeta 'secreto', un nivel por encima.",
             "1) Uso normal:                       $ curl -s 'localhost:8085/ver?f=info.txt'",
             "2) Mira el mensaje de error con un fichero que no existe: te dice la ruta real.",
             "3) Sube de nivel con ../ :           $ curl -s 'localhost:8085/ver?f=../secreto/flag.txt'",
             "Leccion: nunca concatenes lo que escribe el usuario en una ruta sin validarla."]),
]

MK = {
 6: '''import os, random, shutil
b = os.path.dirname(os.path.abspath(__file__))
d = os.path.join(os.path.dirname(b), "oficina")
shutil.rmtree(d, ignore_errors=True)
rnd = random.Random(6)
areas = ["rrhh", "finanzas", "it", "legal", "ventas", "compras"]
for a in areas:
    for s in ["2022", "2023", "2024", "archivo", "borradores"]:
        p = os.path.join(d, a, s); os.makedirs(p)
        for i in range(rnd.randint(3, 6)):
            open(os.path.join(p, "doc_%02d.txt" % i), "w").write("Documento interno %s/%s/%d\\nclave: no_es_esta_%d\\n" % (a, s, i, rnd.randint(100, 999)))
sec = os.path.join(d, "it", ".archivo", ".copia")
os.makedirs(sec)
f = os.path.join(sec, "notas_antiguas.txt")
open(f, "w").write("Notas del administrador anterior\\nclave: GLL{find_grep_y_chmod}\\n")
os.chmod(f, 0)
''',
 11: '''import os, subprocess
b = os.path.dirname(os.path.abspath(__file__))
d = os.path.dirname(b)
open(os.path.join(d, "nota.txt"), "w").write("Nota interna\nBandera: GLL{zip_cae_con_diccionario}\n")
z = os.path.join(d, "secreto.zip")
if os.path.exists(z): os.remove(z)
subprocess.run(["zip", "-q", "-P", "fantasma", z, "nota.txt"], cwd=d, check=True)
os.remove(os.path.join(d, "nota.txt"))
''',
 9: '''import base64, os, random, struct, zlib
b = os.path.dirname(os.path.abspath(__file__))
rnd = random.Random(9)
ihdr = b"IHDR" + struct.pack(">IIBBBBB", 16, 16, 8, 2, 0, 0, 0)
png = b"\\x89PNG\\r\\n\\x1a\\n" + struct.pack(">I", 13) + ihdr + struct.pack(">I", zlib.crc32(ihdr)) + bytes(rnd.randrange(256) for _ in range(600))
msg = ("Imagen corporativa v2 -- " + "x" * 20 + " nota interna: " + base64.b64encode(b"GLL{strings_no_miente}").decode() + " -- fin").encode()
png2 = bytes(rnd.randrange(256) for _ in range(900))
open(os.path.join(os.path.dirname(b), "descarga.dat"), "wb").write(png + b"\\x00\\x01\\x02" + msg + b"\\x00" + png2)
''',
}

def ts(s): return json.dumps(s, ensure_ascii=False)
total = len(RETOS)

for r in RETOS:
    n = r["n"]
    h = hashlib.sha256(r["flag"].encode()).hexdigest()
    files = {"comprobar.py": COMPROBAR % (h, n, total), **r.get("extra", {})}
    pre = []
    if r.get("server"):
        sv = (root / f"retos/reto{n}.py").read_text(encoding="utf-8")
        files[".srv/server.py"] = sv
        pre = ['pkill -f "kali-reto%d/.srv" || true' % n,
               'nohup python3 "$PWD/.srv/server.py" >/dev/null 2>&1 &',
               'for i in $(seq 1 80); do ss -ltn | grep -q ":%d " && break; sleep 0.25; done' % r["port"]]
    if r.get("setup"):
        files[".srv/mk.py"] = MK[n]
        pre = ['python3 "$PWD/.srv/mk.py"']
    if r.get("pre"):
        pre = r["pre"]
    intro = r["intro"] + ["Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera y cuenta tu progreso)"]
    body = f'''// SPDX-License-Identifier: MIT
// Ghost Academy: reto {n} (generado por desktop/gen_retos.py).
import {{ tool }} from "../_tool.ts";

export default tool({{
	id: "reto{n}",
	title: {ts(r["nombre"])},
	desc: {ts(r["desc"])},
	icon: {ts(r["icon"])},
	colors: {json.dumps(r["colors"])},
	pre: {json.dumps(pre, ensure_ascii=False)},
	intro: {json.dumps(intro, ensure_ascii=False)},
	files: {json.dumps(files, ensure_ascii=False)},
}});
'''
    (out / f"reto{n}.ts").write_text(body, encoding="utf-8")

(out.parent / "retos.ts").write_text('''// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Retos" (CTF locales con bandera, sin red).
import { defineGroup } from "../types.ts";
''' + "".join(f'import reto{r["n"]} from "./retos/reto{r["n"]}.ts";\n' for r in RETOS) + '''
export default defineGroup({
	id: "retos", title: "Retos", desc: "%d CTF locales con bandera: reconocimiento, web, SQLi, fuerza bruta, netcat, logs, hashes, forense, privilegios, ZIP, cookies, path traversal",
	// Una bandera.
	icon: { svg: '<path fill="currentColor" d="M6 2h2v20H6z"/><path fill="currentColor" d="M9 3h11l-3 4.5L20 12H9z"/>' },
	colors: ["#f59e0b", "#451a03"],
}, [''' % total + ", ".join(f"reto{r['n']}" for r in RETOS) + "]);\n", encoding="utf-8")
print("ok", total)
