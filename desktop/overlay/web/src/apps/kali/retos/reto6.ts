// SPDX-License-Identifier: MIT
// Ghost Academy: reto 6 (generado por desktop/gen_retos.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto6",
	title: "Reto 6 · Buscar en el sistema",
	desc: "find, grep y permisos: localiza un fichero escondido",
	icon: "📂",
	colors: ["#d97706", "#451a03"],
	pre: ["python3 \"$PWD/.srv/mk.py\""],
	intro: ["La carpeta oficina/ de la empresa guarda cientos de ficheros. En uno hay una 'clave:' que es la bandera.", "1) Mira la estructura:               $ tree -a oficina | head -40", "2) Busca por texto en todo el arbol: $ grep -r 'GLL{' oficina", "3) Si algo da 'Permission denied', mira los permisos ($ ls -la) y cambialos ($ chmod u+r fichero).", "Pista: los ficheros y carpetas que empiezan por punto estan ocultos; usa ls -a / find -name '.*'.", "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera y cuenta tu progreso)"],
	files: {"comprobar.py": "import hashlib, os, sys\nH = \"1b3af02f0dd743dca9295cd9b7c3330adb5532da223b012139ea54170e783a0a\"\nN = 6\nTOTAL = 13\nP = os.path.expanduser(\"~/.ghostlab-progreso\")\n\ndef hechos():\n    return sorted(set(open(P).read().split())) if os.path.exists(P) else []\n\ndef resumen():\n    h = [x for x in hechos() if x.startswith(\"reto\")]\n    print(\"Progreso: %d/%d retos superados (%s)\" % (len(h), TOTAL, \", \".join(h) or \"ninguno\"))\n\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py 'GLL{...}'\")\n    resumen()\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    if \"reto%d\" % N not in hechos():\n        open(P, \"a\").write(\"reto%d\\n\" % N)\n    print(\"CORRECTO. Reto superado.\")\n    resumen()\nelse:\n    print(\"No es esa. Sigue buscando.\")\n", ".srv/mk.py": "import os, random, shutil\nb = os.path.dirname(os.path.abspath(__file__))\nd = os.path.join(os.path.dirname(b), \"oficina\")\nshutil.rmtree(d, ignore_errors=True)\nrnd = random.Random(6)\nareas = [\"rrhh\", \"finanzas\", \"it\", \"legal\", \"ventas\", \"compras\"]\nfor a in areas:\n    for s in [\"2022\", \"2023\", \"2024\", \"archivo\", \"borradores\"]:\n        p = os.path.join(d, a, s); os.makedirs(p)\n        for i in range(rnd.randint(3, 6)):\n            open(os.path.join(p, \"doc_%02d.txt\" % i), \"w\").write(\"Documento interno %s/%s/%d\\nclave: no_es_esta_%d\\n\" % (a, s, i, rnd.randint(100, 999)))\nsec = os.path.join(d, \"it\", \".archivo\", \".copia\")\nos.makedirs(sec)\nf = os.path.join(sec, \"notas_antiguas.txt\")\nopen(f, \"w\").write(\"Notas del administrador anterior\\nclave: GLL{find_grep_y_chmod}\\n\")\nos.chmod(f, 0)\n"},
});
