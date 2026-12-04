// SPDX-License-Identifier: MIT
// Ghost Academy: reto 1 (generado por desktop/gen_retos.py a partir de desktop/retos/reto1.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto1",
	title: "Reto 1 · Reconocimiento",
	desc: "Encuentra el servicio escondido en un puerto raro",
	icon: "🛰",
	colors: ["#0ea5e9", "#082f49"],
	pre: [
		"pkill -f \"kali-reto1/.srv\" || true",
		"nohup python3 \"$PWD/.srv/server.py\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: [
 "Hay varios servicios escuchando en esta maquina (localhost). Uno de ellos guarda la bandera.",
 "1) Descubre los puertos abiertos:   $ nmap -sT -p 1-40000 localhost",
 "2) Identifica cada servicio:        $ nmap -sT -sV -p <puertos> localhost",
 "3) Conectate al que no es un servicio normal:   $ ncat localhost <puerto>",
 "Pista: los puertos 'raros' (altos, sin servicio conocido) suelen ser los interesantes.",
 "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"
],
	files: {
 ".srv/server.py": "# Reto 1 - Reconocimiento: varios servicios locales; uno escondido en un puerto raro.\nimport base64, socketserver, threading\nFLAG = base64.b64decode(\"R0xMe3B1ZXJ0b19lc2NvbmRpZG9fMzEzMzd9\").decode()\n\ndef servicio(banner, respuesta=b\"\"):\n    class H(socketserver.BaseRequestHandler):\n        def handle(self):\n            try:\n                self.request.sendall(banner)\n                self.request.settimeout(5)\n                while True:\n                    d = self.request.recv(1024)\n                    if not d: break\n                    if respuesta: self.request.sendall(respuesta)\n            except Exception:\n                pass\n    return H\n\nclass S(socketserver.ThreadingTCPServer):\n    allow_reuse_address = True\n    daemon_threads = True\n\nPUERTOS = {\n    2121: servicio(b\"220 Ghost FTP 2.3 listo\\r\\n\", b\"530 Inicia sesion primero\\r\\n\"),\n    2222: servicio(b\"SSH-2.0-OpenSSH_8.4p1 GhostLab\\r\\n\"),\n    2525: servicio(b\"220 mail.ghostcorp.local ESMTP\\r\\n\", b\"502 Comando no implementado\\r\\n\"),\n    31337: servicio((\"GLL-SERVICIO v1.0\\r\\nBandera: %s\\r\\n\" % FLAG).encode()),\n}\nfor p, h in PUERTOS.items():\n    srv = S((\"127.0.0.1\", p), h)\n    threading.Thread(target=srv.serve_forever, daemon=True).start()\nthreading.Event().wait()\n",
 "comprobar.py": "import hashlib, sys\nH = \"a65ac860d83e1f6adaca0dd26ee46e1a4459af98b2813a0142c41db681277638\"\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py GLL{...}\")\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    print(\"CORRECTO. Reto superado.\")\nelse:\n    print(\"No es esa. Sigue buscando.\")\n"
},
});
