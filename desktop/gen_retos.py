"""Genera overlay/web/src/apps/kali/retos/*.ts a partir de retos/*.py (los servidores) y las guias."""
import hashlib, json, pathlib

root = pathlib.Path(__file__).parent
out = root / "overlay/web/src/apps/kali/retos"
out.mkdir(parents=True, exist_ok=True)

COMPROBAR = '''import hashlib, sys
H = "%s"
f = " ".join(sys.argv[1:]).strip()
if not f:
    print("Uso: python3 comprobar.py GLL{...}")
elif hashlib.sha256(f.encode()).hexdigest() == H:
    print("CORRECTO. Reto superado.")
else:
    print("No es esa. Sigue buscando.")
'''

PASS = ["123456","password","12345678","qwerty","abc123","monkey","letmein","trustno1","dragon","baseball","iloveyou","master","sunshine","ashley","bailey","passw0rd","shadow","123123","654321","superman","qazwsx","michael","football","welcome","jesus","ninja","mustang","password1","admin","admin123","root","toor","princess","azerty","hola1234","contrasena","123456789","1234567","111111","000000","freedom","whatever","starwars","hunter","charlie","696969","batman","access","flower","hello","cheese","lovely","jordan","pepper","zaq12wsx","love","dragon2020","summer","ghost","fantasma","kali","linux","secret","changeme","default","guest","login","pass","test","qwerty123","letmein1","maria","carlos","alicante","madrid"]

RETOS = [
 dict(n=1, nombre="Reto 1 · Reconocimiento", desc="Encuentra el servicio escondido en un puerto raro", icon="🛰", colors=["#0ea5e9","#082f49"],
      flag="GLL{puerto_escondido_31337}",
      intro=["Hay varios servicios escuchando en esta maquina (localhost). Uno de ellos guarda la bandera.",
             "1) Descubre los puertos abiertos:   $ nmap -sT -p 1-40000 localhost",
             "2) Identifica cada servicio:        $ nmap -sT -sV -p <puertos> localhost",
             "3) Conectate al que no es un servicio normal:   $ ncat localhost <puerto>",
             "Pista: los puertos 'raros' (altos, sin servicio conocido) suelen ser los interesantes."]),
 dict(n=2, nombre="Reto 2 · Web oculta", desc="Descubre directorios que no estan enlazados (puerto 8081)", icon="🕸", colors=["#7c3aed","#2e1065"],
      flag="GLL{robots_no_es_un_escudo}", extra={"palabras.txt":"admin\nlogin\nprivado\nbackup\nimages\ncss\njs\nuploads\nconfig\ntest\ndev\nold\nbin\nweb\nsecret\ntmp\n"},
      intro=["Una web interna en http://localhost:8081 esconde un fichero con la bandera.",
             "1) Mira lo que ve cualquiera:        $ curl -s localhost:8081/ ; curl -s localhost:8081/robots.txt",
             "2) Busca rutas ocultas:              $ gobuster dir -u http://localhost:8081 -w palabras.txt",
             "   o con ffuf:                       $ ffuf -u http://localhost:8081/FUZZ -w palabras.txt",
             "3) Explora lo que encuentres con curl hasta dar con la bandera."]),
 dict(n=3, nombre="Reto 3 · Inyeccion SQL", desc="Saca datos de la base de datos de una tienda (puerto 8082)", icon="💉", colors=["#dc2626","#450a0a"],
      flag="GLL{comillas_que_abren_puertas}",
      intro=["La tienda http://localhost:8082 consulta una base de datos con el parametro id. En otra tabla hay una bandera.",
             "1) Mira el comportamiento normal:    $ curl -s 'localhost:8082/producto?id=1'",
             "2) Rompe la consulta con una comilla: $ curl -s \"localhost:8082/producto?id=1'\"",
             "3) A mano (UNION) o automatico:      $ sqlmap -u 'http://localhost:8082/producto?id=1' --batch --technique=U --dump -T secretos",
             "   (con --technique=U va mucho mas rapido; sin el, sqlmap puede tardar 1-2 min en esta maquina)",
             "Pista: la base es SQLite y la tabla con la bandera no es la de productos."]),
 dict(n=4, nombre="Reto 4 · Fuerza bruta", desc="Averigua la clave del panel de administracion (puerto 8083)", icon="🔑", colors=["#be123c","#4c0519"],
      flag="GLL{contrasena_de_diccionario}", extra={"pass.txt":"\n".join(PASS)+"\n"},
      intro=["El panel http://localhost:8083 tiene el usuario admin. Su clave esta en una lista de contrasenas comunes (pass.txt).",
             "1) Mira el formulario:               $ curl -s localhost:8083",
             "2) Ataca con hydra:",
             "$ hydra -l admin -P pass.txt -s 8083 127.0.0.1 http-post-form \"/login:usuario=^USER^&clave=^PASS^:F=incorrectas\"",
             "3) Entra con la clave encontrada y lee la bandera."]),
 dict(n=5, nombre="Reto 5 · Protocolo con netcat", desc="Resuelve 3 rondas de decodificacion (puerto 9001)", icon="📡", colors=["#059669","#022c22"],
      flag="GLL{base64_no_es_cifrado}",
      intro=["El servicio localhost:9001 te pide decodificar tres mensajes seguidos (base64, hexadecimal, al reves).",
             "Cada vez cambia la palabra. Tienes 90 s.",
             "1) A mano:                           $ ncat localhost 9001",
             "   (usa: echo 'xxxx' | base64 -d   y   echo 'xxxx' | xxd -r -p)",
             "2) Reto extra: automatizalo con un script de Python usando socket y base64."]),
]

def ts(s): return json.dumps(s, ensure_ascii=False)

for r in RETOS:
    n = r["n"]; sv = (root / f"retos/reto{n}.py").read_text(encoding="utf-8")
    h = hashlib.sha256(r["flag"].encode()).hexdigest()
    files = {".srv/server.py": sv, "comprobar.py": COMPROBAR % h, **r.get("extra", {})}
    intro = r["intro"] + ["Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"]
    body = f'''// SPDX-License-Identifier: MIT
// Ghost Academy: reto {n} (generado por desktop/gen_retos.py a partir de desktop/retos/reto{n}.py).
import {{ tool }} from "../_tool.ts";

export default tool({{
	id: "reto{n}",
	title: {ts(r["nombre"])},
	desc: {ts(r["desc"])},
	icon: {ts(r["icon"])},
	colors: {json.dumps(r["colors"])},
	pre: [
		"pkill -f \\"kali-reto{n}/.srv\\" || true",
		"nohup python3 \\"$PWD/.srv/server.py\\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: {json.dumps(intro, ensure_ascii=False, indent=1)},
	files: {json.dumps(files, ensure_ascii=False, indent=1)},
}});
'''
    (out / f"reto{n}.ts").write_text(body, encoding="utf-8")

(out.parent / "retos.ts").write_text('''// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Retos" (CTF locales con bandera, sin red).
import { defineGroup } from "../types.ts";
''' + "".join(f'import reto{r["n"]} from "./retos/reto{r["n"]}.ts";\n' for r in RETOS) + '''
export default defineGroup({
	id: "retos", title: "Retos", desc: "CTF locales con bandera: reconocimiento, web, SQLi, fuerza bruta, netcat",
	// Una bandera.
	icon: { svg: '<path fill="currentColor" d="M6 2h2v20H6z"/><path fill="currentColor" d="M9 3h11l-3 4.5L20 12H9z"/>' },
	colors: ["#f59e0b", "#451a03"],
}, [''' + ", ".join(f"reto{r['n']}" for r in RETOS) + "]);\n", encoding="utf-8")
print("ok")
