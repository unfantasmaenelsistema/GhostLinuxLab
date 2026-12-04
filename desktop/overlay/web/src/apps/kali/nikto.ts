// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "nikto",
	"title": "Nikto",
	"desc": "Escaner de configuracion insegura en servidores web",
	"icon": "🕷",
	"colors": [
	 "#7c3aed",
	 "#2e1065"
	],
	"net": true,
	"intro": [
	 "Revisa un servidor web en busca de ficheros y cabeceras peligrosas.",
	 "$ nikto -h http://testphp.vulnweb.com -maxtime 90s",
	 "Tarda: usa -maxtime para acotarlo."
	]
});
