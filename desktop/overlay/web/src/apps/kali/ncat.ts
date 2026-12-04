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
	"intro": [
	 "Habla a mano con un servicio. Prueba una conversacion entre dos conexiones en esta maquina:",
	 "$ ncat -l 4444 &            # escucha en el puerto 4444",
	 "$ echo 'hola desde el cliente' | ncat localhost 4444",
	 "$ jobs; kill %1",
	 "Un HTTP a mano contra un servidor local:",
	 "$ python3 -m http.server 8000 &",
	 "$ printf 'GET / HTTP/1.0\\r\\n\\r\\n' | ncat localhost 8000 | head"
	]
});
