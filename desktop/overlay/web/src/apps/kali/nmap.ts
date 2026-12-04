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
	"intro": [
	 "Descubre que puertos tiene abiertos una maquina. Aqui solo vale -sT (TCP connect).",
	 "Practica sin Internet: levanta un servidor local y escanealo.",
	 "$ python3 -m http.server 8000 &",
	 "$ nmap -sT -p 1-10000 localhost",
	 "$ nmap -sT -p- localhost   # todos los puertos, 1-2 s (-sV es muy lento aqui)",
	 "$ kill %1   # para el servidor"
	]
});
