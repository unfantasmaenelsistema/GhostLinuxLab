// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "ncat",
	"title": "Ncat",
	"desc": "Navaja suiza de red: conectar, enviar y escuchar",
	"icon": "🔌",
	"colors": [
	 "#0d9488",
	 "#042f2e"
	],
	"net": true,
	"intro": [
	 "Habla a mano con un servicio: aqui un HTTP minimo.",
	 "$ printf 'HEAD / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n' | ncat example.com 80",
	 "$ ncat -v scanme.nmap.org 22 </dev/null   # lee el banner del servicio"
	]
});
