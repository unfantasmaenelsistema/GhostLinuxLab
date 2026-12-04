// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "python",
	"title": "Python 3",
	"desc": "Terminal de Python para scripts de red y seguridad",
	"icon": "🐍",
	"colors": [
	 "#eab308",
	 "#422006"
	],
	"intro": [
	 "Escribe tus propias herramientas.",
	 "$ python3",
	 "$ python3 -c \"import socket;s=socket.socket();s.connect(('example.com',80));print(s.getpeername())\"",
	 "$ python3 -m http.server 8000   # un servidor local para practicar"
	]
});
