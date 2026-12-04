// SPDX-License-Identifier: MIT
// Ghost Academy: reto 10 (generado por desktop/gen_retos.py).
import { tool } from "../_tool.ts";

export default tool({
	id: "reto10",
	title: "Reto 10 · Escalada de privilegios",
	desc: "Pasa de usuario limitado a root con sudo mal configurado",
	icon: "⬆️",
	colors: ["#b91c1c", "#1c1917"],
	pre: ["sudo sh -c 'id invitado >/dev/null 2>&1 || useradd -m -s /bin/bash invitado; echo invitado:invitado | chpasswd; echo \"invitado ALL=(root) NOPASSWD: /usr/bin/find\" > /etc/sudoers.d/invitado; chmod 440 /etc/sudoers.d/invitado; echo \"Bandera: GLL{sudo_find_es_root}\" > /root/flag.txt; chmod 600 /root/flag.txt'"],
	intro: ["Se ha creado el usuario 'invitado' (clave: invitado), sin privilegios. En /root/flag.txt esta la bandera.", "Tu usuario normal ya es administrador; el reto es hacerlo COMO invitado, como haria un atacante:", "1) Cambia de usuario:                $ su - invitado", "2) Que puede ejecutar con sudo?:     $ sudo -l", "3) Ese programa permite ejecutar comandos... busca 'find -exec' (GTFOBins):", "                                     $ sudo find /root -name flag.txt -exec cat {} \\;", "Leccion: dar sudo a un programa que ejecuta otros programas equivale a dar root.", "Cuando termines escribe 'exit' para volver a tu usuario y ejecuta comprobar.py.", "Al terminar:  $ python3 comprobar.py 'GLL{...}'   (verifica tu bandera y cuenta tu progreso)"],
	files: {"comprobar.py": "import hashlib, os, sys\nH = \"0f46a948a315cde3193d0385ff263567586b09b3fc65a1c516d3dcd56b8774d6\"\nN = 10\nTOTAL = 13\nP = os.path.expanduser(\"~/.ghostlab-progreso\")\n\ndef hechos():\n    return sorted(set(open(P).read().split())) if os.path.exists(P) else []\n\ndef resumen():\n    h = [x for x in hechos() if x.startswith(\"reto\")]\n    print(\"Progreso: %d/%d retos superados (%s)\" % (len(h), TOTAL, \", \".join(h) or \"ninguno\"))\n\nf = \" \".join(sys.argv[1:]).strip()\nif not f:\n    print(\"Uso: python3 comprobar.py 'GLL{...}'\")\n    resumen()\nelif hashlib.sha256(f.encode()).hexdigest() == H:\n    if \"reto%d\" % N not in hechos():\n        open(P, \"a\").write(\"reto%d\\n\" % N)\n    print(\"CORRECTO. Reto superado.\")\n    resumen()\nelse:\n    print(\"No es esa. Sigue buscando.\")\n"},
});
