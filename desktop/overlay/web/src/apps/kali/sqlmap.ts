// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "sqlmap",
	"title": "sqlmap",
	"desc": "Deteccion y explotacion de inyeccion SQL",
	"icon": "💉",
	"colors": [
	 "#dc2626",
	 "#450a0a"
	],
	"net": true,
	"intro": [
	 "Prueba una URL con parametros contra una web de practicas.",
	 "$ sqlmap -u 'http://testphp.vulnweb.com/listproducts.php?cat=1' --batch --dbs",
	 "$ sqlmap -u 'http://testphp.vulnweb.com/listproducts.php?cat=1' --batch -D acuart --tables",
	 "testphp.vulnweb.com es una web vulnerable publicada a proposito para practicar."
	]
});
