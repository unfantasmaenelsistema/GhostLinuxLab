// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "nmap",
	"title": "Nmap",
	"desc": "Escaner de puertos y servicios (modo connect, sin sockets crudos)",
	"icon": "🔎",
	"colors": [
	 "#0ea5e9",
	 "#082f49"
	],
	"net": true,
	"intro": [
	 "Descubre que puertos tiene abiertos una maquina. Aqui solo vale -sT (TCP connect).",
	 "$ nmap -sT -Pn -p 22,80,443 scanme.nmap.org",
	 "$ nmap -sT -Pn -sV -p 80 scanme.nmap.org",
	 "$ nmap -sT -Pn --top-ports 20 scanme.nmap.org",
	 "scanme.nmap.org es un objetivo que el proyecto Nmap permite escanear con moderacion."
	]
});
