// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "hydra",
	"title": "Hydra",
	"desc": "Fuerza bruta de credenciales (SSH, FTP, HTTP...)",
	"icon": "🗝",
	"colors": [
	 "#be123c",
	 "#4c0519"
	],
	"net": true,
	"intro": [
	 "Prueba usuarios y contrasenas contra un servicio. pass.txt trae una lista corta.",
	 "$ hydra -h",
	 "$ hydra -l admin -P pass.txt <objetivo-autorizado> ssh",
	 "No hay objetivo publico para esto: se usara con las maquinas de practica del curso."
	],
	"files": {
	 "pass.txt": "123456\npassword\nadmin\nqwerty\nletmein\nwelcome\n"
	}
});
