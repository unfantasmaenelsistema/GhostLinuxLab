// SPDX-License-Identifier: MIT
// Ghost Academy: reto 5 (generado por desktop/gen_retos.py a partir de desktop/retos/reto5.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto5",
	title: "Reto 5 · Protocolo con netcat",
	desc: "Resuelve 3 rondas de decodificacion (puerto 9001)",
	icon: "📡",
	colors: ["#059669", "#022c22"],
	pre: [
		"pkill -f \"kali-reto5/.srv\" || true",
		"nohup python3 \"$PWD/.srv/server.py\" >/dev/null 2>&1 &",
		"sleep 1",
	],
	intro: [
 "El servicio localhost:9001 te pide decodificar tres mensajes seguidos (base64, hexadecimal, al reves).",
 "Cada vez cambia la palabra. Tienes 90 s.",
 "1) A mano:                           $ ncat localhost 9001",
 "   (usa: echo 'xxxx' | base64 -d   y   echo 'xxxx' | xxd -r -p)",
 "2) Reto extra: automatizalo con un script de Python usando socket y base64.",
 "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera)"
],
	files: {
 ".srv/server.py": "# Reto 5 - Protocolo por netcat: tres rondas de decodificacion.\nimport base64, binascii, random, socketserver\nFLAG = base64.b64decode(\"R0xMe2Jhc2U2NF9ub19lc19jaWZyYWRvfQ==\").decode()\nPALABRAS = [\"fantasma\", \"kernel\", \"puerto\", \"sudo\", \"paquete\", \"firewall\", \"token\", \"socket\", \"payload\", \"hash\"]\n\nclass H(socketserver.StreamRequestHandler):\n    def handle(self):\n        self.request.settimeout(90)\n        rondas = [\n            (\"base64\", lambda w: base64.b64encode(w.encode()).decode()),\n            (\"hexadecimal\", lambda w: binascii.hexlify(w.encode()).decode()),\n            (\"al reves (invertida)\", lambda w: w[::-1]),\n        ]\n        try:\n            self.wfile.write(b\"== Servicio de verificacion GhostLab ==\\nDecodifica cada mensaje y responde con la palabra original.\\n\")\n            for i, (nombre, f) in enumerate(rondas, 1):\n                w = random.choice(PALABRAS)\n                self.wfile.write((\"Ronda %d/3 (%s): %s\\n> \" % (i, nombre, f(w))).encode())\n                r = self.rfile.readline().decode(errors=\"ignore\").strip()\n                if r != w:\n                    self.wfile.write(b\"Incorrecto. Fin.\\n\"); return\n            self.wfile.write((\"Correcto. Bandera: %s\\n\" % FLAG).encode())\n        except Exception:\n            pass\n\nclass S(socketserver.ThreadingTCPServer):\n    allow_reuse_address = True\n    daemon_threads = True\nS((\"127.0.0.1\", 9001), H).serve_forever()\n",
 "comprobar.py": "import hashlib, sys\nH = \"4dcc3b97d8391f615ad317f2e43201b2c2b727030d017310539a0fd589320a13\"\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py GLL{...}\")\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    print(\"CORRECTO. Reto superado.\")\nelse:\n    print(\"No es esa. Sigue buscando.\")\n"
},
});
