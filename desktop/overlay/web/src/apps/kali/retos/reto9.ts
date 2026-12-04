// SPDX-License-Identifier: MIT
// Ghost Academy: reto 9 (generado por desktop/gen_retos.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto9",
	title: "Reto 9 · Archivo sospechoso",
	desc: "Analisis forense basico: file, strings, xxd, base64",
	icon: "🧬",
	colors: ["#475569", "#0f172a"],
	pre: ["python3 \"$PWD/.srv/mk.py\""],
	intro: ["Han encontrado descarga.dat en un equipo. Parece una imagen, pero esconde algo.", "1) Que es en realidad:               $ file descarga.dat", "2) Texto legible dentro:             $ strings descarga.dat", "3) Mira los bytes:                   $ xxd descarga.dat | head", "4) Si algo parece base64, decodificalo: $ echo '...' | base64 -d", "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera y cuenta tu progreso)"],
	files: {"comprobar.py": "import hashlib, os, sys\nH = \"73797cfc06f95b5908dbe6a8ea6a637c3dbba44426f587c9792e3c62ed069690\"\nN = 9\nTOTAL = 13\nP = os.path.expanduser(\"~/.ghostlab-progreso\")\n\ndef hechos():\n    return sorted(set(open(P).read().split())) if os.path.exists(P) else []\n\ndef resumen():\n    h = [x for x in hechos() if x.startswith(\"reto\")]\n    print(\"Progreso: %d/%d retos superados (%s)\" % (len(h), TOTAL, \", \".join(h) or \"ninguno\"))\n\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py 'GLL{...}'\")\n    resumen()\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    if \"reto%d\" % N not in hechos():\n        open(P, \"a\").write(\"reto%d\\n\" % N)\n    print(\"CORRECTO. Reto superado.\")\n    resumen()\nelse:\n    print(\"No es esa. Sigue buscando.\")\n", ".srv/mk.py": "import base64, os, random, struct, zlib\nb = os.path.dirname(os.path.abspath(__file__))\nrnd = random.Random(9)\nihdr = b\"IHDR\" + struct.pack(\">IIBBBBB\", 16, 16, 8, 2, 0, 0, 0)\npng = b\"\\x89PNG\\r\\n\\x1a\\n\" + struct.pack(\">I\", 13) + ihdr + struct.pack(\">I\", zlib.crc32(ihdr)) + bytes(rnd.randrange(256) for _ in range(600))\nmsg = (\"Imagen corporativa v2 -- \" + \"x\" * 20 + \" nota interna: \" + base64.b64encode(b\"GLL{strings_no_miente}\").decode() + \" -- fin\").encode()\npng2 = bytes(rnd.randrange(256) for _ in range(900))\nopen(os.path.join(os.path.dirname(b), \"descarga.dat\"), \"wb\").write(png + b\"\\x00\\x01\\x02\" + msg + b\"\\x00\" + png2)\n"},
});
