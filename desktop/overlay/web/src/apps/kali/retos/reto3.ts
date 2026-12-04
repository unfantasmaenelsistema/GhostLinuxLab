// SPDX-License-Identifier: MIT
// Ghost Academy: reto 3 (generado por desktop/gen_retos.py a partir de desktop/retos/reto3.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto3",
	title: "Reto 3 · Inyeccion SQL",
	desc: "Saca datos de la base de datos de una tienda (puerto 8082)",
	icon: "💉",
	colors: ["#dc2626", "#450a0a"],
	pre: [
		"pkill -f \"kali-reto3/.srv\" || true",
		"nohup python3 \"$PWD/.srv/server.py\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: [
 "La tienda http://localhost:8082 consulta una base de datos con el parametro id. En otra tabla hay una bandera.",
 "1) Mira el comportamiento normal:    $ curl -s 'localhost:8082/producto?id=1'",
 "2) Rompe la consulta con una comilla: $ curl -s \"localhost:8082/producto?id=1'\"",
 "3) A mano (UNION) o automatico:      $ sqlmap -u 'http://localhost:8082/producto?id=1' --batch --technique=U --dump -T secretos",
 "   (con --technique=U va mucho mas rapido; sin el, sqlmap puede tardar 1-2 min en esta maquina)",
 "Pista: la base es SQLite y la tabla con la bandera no es la de productos.",
 "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"
],
	files: {
 ".srv/server.py": "# Reto 3 - Inyeccion SQL en una tienda (sqlite en memoria).\nimport base64, sqlite3, threading\nfrom urllib.parse import urlparse, parse_qs\nfrom http.server import ThreadingHTTPServer, BaseHTTPRequestHandler\nFLAG = base64.b64decode(\"R0xMe2NvbWlsbGFzX3F1ZV9hYnJlbl9wdWVydGFzfQ==\").decode()\n\ndb = sqlite3.connect(\":memory:\", check_same_thread=False)\nlock = threading.Lock()\ndb.executescript(\"\"\"\nCREATE TABLE productos(id INTEGER, nombre TEXT, precio REAL);\nINSERT INTO productos VALUES (1,'Camiseta fantasma',15.0),(2,'Taza GhostLab',9.5),(3,'Pegatina Kali',2.0);\nCREATE TABLE secretos(id INTEGER, bandera TEXT);\n\"\"\")\ndb.execute(\"INSERT INTO secretos VALUES (1, ?)\", (FLAG,))\n\ndef pag(t):\n    return (\"<!doctype html><meta charset=utf-8><title>Tienda Ghost</title><body style='font-family:sans-serif'><h1>Tienda Ghost</h1>%s</body>\" % t).encode()\n\nclass H(BaseHTTPRequestHandler):\n    def do_GET(self):\n        u = urlparse(self.path); q = parse_qs(u.query)\n        if u.path == \"/producto\":\n            pid = q.get(\"id\", [\"\"])[0]\n            try:\n                with lock:\n                    fila = db.execute(\"SELECT nombre, precio FROM productos WHERE id=\" + pid).fetchall()\n                cuerpo = \"\".join(\"<p>%s - %s EUR</p>\" % f for f in fila) or \"<p>No existe.</p>\"\n            except Exception as e:\n                cuerpo = \"<p>Error SQL: %s</p>\" % e\n            b = pag(cuerpo)\n        else:\n            b = pag(\"<ul>\" + \"\".join(\"<li><a href='/producto?id=%d'>Producto %d</a></li>\" % (i, i) for i in (1, 2, 3)) + \"</ul>\")\n        self.send_response(200); self.send_header(\"Content-Type\", \"text/html; charset=utf-8\"); self.send_header(\"Content-Length\", str(len(b))); self.end_headers(); self.wfile.write(b)\n    def log_message(self, *a): pass\n\nThreadingHTTPServer((\"127.0.0.1\", 8082), H).serve_forever()\n",
 "comprobar.py": "import hashlib, sys\nH = \"c087edb786b1018dff15bc91a381a1c7b9316340eabb9d415dd193a5fa9c27b9\"\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py GLL{...}\")\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    print(\"CORRECTO. Reto superado.\")\nelse:\n    print(\"No es esa. Sigue buscando.\")\n"
},
});
