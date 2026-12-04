// SPDX-License-Identifier: MIT
// Ghost Academy: reto 4 (generado por desktop/gen_retos.py a partir de desktop/retos/reto4.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto4",
	title: "Reto 4 · Fuerza bruta",
	desc: "Averigua la clave del panel de administracion (puerto 8083)",
	icon: "🔑",
	colors: ["#be123c", "#4c0519"],
	pre: [
		"pkill -f \"kali-reto4/.srv\" || true",
		"nohup python3 \"$PWD/.srv/server.py\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: [
 "El panel http://localhost:8083 tiene el usuario admin. Su clave esta en una lista de contrasenas comunes (pass.txt).",
 "1) Mira el formulario:               $ curl -s localhost:8083",
 "2) Ataca con hydra:",
 "$ hydra -l admin -P pass.txt -s 8083 127.0.0.1 http-post-form \"/login:usuario=^USER^&clave=^PASS^:F=incorrectas\"",
 "3) Entra con la clave encontrada y lee la bandera.",
 "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"
],
	files: {
 ".srv/server.py": "# Reto 4 - Fuerza bruta contra un formulario de login (hydra).\nimport base64\nfrom urllib.parse import parse_qs\nfrom http.server import ThreadingHTTPServer, BaseHTTPRequestHandler\nFLAG = base64.b64decode(\"R0xMe2NvbnRyYXNlbmFfZGVfZGljY2lvbmFyaW99\").decode()\nCLAVE = \"dragon2020\"\n\nFORM = \"<h2>Panel de administracion</h2><form method=post action=/login>Usuario <input name=usuario><br>Clave <input name=clave type=text><br><button>Entrar</button></form>\"\n\ndef pag(t):\n    return (\"<!doctype html><meta charset=utf-8><title>Panel</title><body style='font-family:sans-serif'>%s</body>\" % t).encode()\n\nclass H(BaseHTTPRequestHandler):\n    def _r(self, b):\n        self.send_response(200); self.send_header(\"Content-Type\", \"text/html; charset=utf-8\"); self.send_header(\"Content-Length\", str(len(b))); self.end_headers(); self.wfile.write(b)\n    def do_GET(self): self._r(pag(FORM))\n    def do_POST(self):\n        n = int(self.headers.get(\"Content-Length\", 0))\n        d = parse_qs(self.rfile.read(n).decode(errors=\"ignore\"))\n        if d.get(\"usuario\", [\"\"])[0] == \"admin\" and d.get(\"clave\", [\"\"])[0] == CLAVE:\n            self._r(pag(\"<h2>Bienvenido, admin</h2><p>Bandera: %s</p>\" % FLAG))\n        else:\n            self._r(pag(FORM + \"<p style='color:red'>Credenciales incorrectas</p>\"))\n    def log_message(self, *a): pass\n\nThreadingHTTPServer((\"127.0.0.1\", 8083), H).serve_forever()\n",
 "comprobar.py": "import hashlib, sys\nH = \"059343124df5cafad86b36f009d4d6ea4565c61d096afd67416fcee237038a17\"\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py GLL{...}\")\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    print(\"CORRECTO. Reto superado.\")\nelse:\n    print(\"No es esa. Sigue buscando.\")\n",
 "pass.txt": "123456\npassword\n12345678\nqwerty\nabc123\nmonkey\nletmein\ntrustno1\ndragon\nbaseball\niloveyou\nmaster\nsunshine\nashley\nbailey\npassw0rd\nshadow\n123123\n654321\nsuperman\nqazwsx\nmichael\nfootball\nwelcome\njesus\nninja\nmustang\npassword1\nadmin\nadmin123\nroot\ntoor\nprincess\nazerty\nhola1234\ncontrasena\n123456789\n1234567\n111111\n000000\nfreedom\nwhatever\nstarwars\nhunter\ncharlie\n696969\nbatman\naccess\nflower\nhello\ncheese\nlovely\njordan\npepper\nzaq12wsx\nlove\ndragon2020\nsummer\nghost\nfantasma\nkali\nlinux\nsecret\nchangeme\ndefault\nguest\nlogin\npass\ntest\nqwerty123\nletmein1\nmaria\ncarlos\nalicante\nmadrid\n"
},
});
