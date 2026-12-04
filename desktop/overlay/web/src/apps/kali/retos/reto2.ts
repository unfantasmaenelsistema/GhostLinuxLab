// SPDX-License-Identifier: MIT
// Ghost Academy: reto 2 (generado por desktop/gen_retos.py a partir de desktop/retos/reto2.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto2",
	title: "Reto 2 · Web oculta",
	desc: "Descubre directorios que no estan enlazados (puerto 8081)",
	icon: "🕸",
	colors: ["#7c3aed", "#2e1065"],
	pre: [
		"pkill -f \"kali-reto2/.srv\" || true",
		"nohup python3 \"$PWD/.srv/server.py\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: [
 "Una web interna en http://localhost:8081 esconde un fichero con la bandera.",
 "1) Mira lo que ve cualquiera:        $ curl -s localhost:8081/ ; curl -s localhost:8081/robots.txt",
 "2) Busca rutas ocultas:              $ gobuster dir -u http://localhost:8081 -w palabras.txt",
 "   o con ffuf:                       $ ffuf -u http://localhost:8081/FUZZ -w palabras.txt",
 "3) Explora lo que encuentres con curl hasta dar con la bandera.",
 "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"
],
	files: {
 ".srv/server.py": "# Reto 2 - Web oculta: directorios sin enlazar (gobuster / ffuf).\nimport base64\nfrom http.server import ThreadingHTTPServer, BaseHTTPRequestHandler\nFLAG = base64.b64decode(\"R0xMe3JvYm90c19ub19lc191bl9lc2N1ZG99\").decode()\n\ndef pag(t, c=200):\n    return c, (\"<!doctype html><meta charset=utf-8><title>Ghost Corp</title><body style='font-family:sans-serif'>%s</body>\" % t).encode(), \"text/html; charset=utf-8\"\n\nRUTAS = {\n    \"/\": pag(\"<h1>Intranet de Ghost Corp</h1><p>Bienvenido. Nada que ver aqui.</p>\"),\n    \"/robots.txt\": (200, b\"User-agent: *\\nDisallow: /privado/\\n\", \"text/plain\"),\n    \"/privado/\": pag(\"<h2>Privado</h2><p>Solo personal. (Aqui no hay nada util.)</p>\"),\n    \"/login\": pag(\"<h2>Login</h2><p>Acceso deshabilitado.</p>\"),\n    \"/admin\": pag(\"<h2>403</h2><p>Zona restringida.</p>\", 403),\n    \"/images/\": pag(\"<p>Sin imagenes.</p>\"),\n    \"/backup/\": pag(\"<h2>Index of /backup</h2><ul><li><a href='config.old'>config.old</a></li></ul>\"),\n    \"/backup/config.old\": (200, (\"# config antigua\\ndb_user=app\\ndb_pass=cambiar_esto\\n# nota del admin: bandera = %s\\n\" % FLAG).encode(), \"text/plain\"),\n}\n\nclass H(BaseHTTPRequestHandler):\n    def do_GET(self):\n        p = self.path.split(\"?\")[0]\n        if p in (\"/privado\", \"/backup\", \"/images\"):\n            self.send_response(301); self.send_header(\"Location\", p + \"/\"); self.end_headers(); return\n        c, b, t = RUTAS.get(p, pag(\"<h2>404</h2>\", 404))\n        self.send_response(c); self.send_header(\"Content-Type\", t); self.send_header(\"Content-Length\", str(len(b))); self.end_headers(); self.wfile.write(b)\n    def log_message(self, *a): pass\n\nThreadingHTTPServer((\"127.0.0.1\", 8081), H).serve_forever()\n",
 "comprobar.py": "import hashlib, sys\nH = \"93cd07fecdbdaada8e7348babfad9b0e7296c6ff417f500f46594e9cf2144d97\"\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py GLL{...}\")\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    print(\"CORRECTO. Reto superado.\")\nelse:\n    print(\"No es esa. Sigue buscando.\")\n",
 "palabras.txt": "admin\nlogin\nprivado\nbackup\nimages\ncss\njs\nuploads\nconfig\ntest\ndev\nold\nbin\nweb\nsecret\ntmp\n"
},
});
