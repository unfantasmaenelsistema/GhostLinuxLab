// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "ffuf",
	"title": "ffuf",
	"desc": "Fuzzing web rapido (rutas, parametros, cabeceras)",
	"icon": "⚡",
	"colors": [
	 "#f59e0b",
	 "#451a03"
	],
	"net": true,
	"intro": [
	 "Sustituye FUZZ por cada palabra de la lista y filtra por codigo de respuesta.",
	 "$ ffuf -u http://testphp.vulnweb.com/FUZZ -w common.txt -mc 200,301,302",
	 "$ ffuf -u http://testphp.vulnweb.com/FUZZ -w common.txt -fc 404 -t 10"
	],
	"files": {
	 "common.txt": "admin\\nlogin\\ntest\\nindex\\nimages\\nimg\\ncss\\njs\\nassets\\nstatic\\nupload\\nuploads\\nfiles\\nbackup\\nold\\nnew\\ndev\\napi\\nprivate\\nsecret\\nconfig\\nconf\\ndata\\ndb\\ndatabase\\ncgi-bin\\nwp-admin\\nwp-content\\nphpmyadmin\\nrobots.txt\\nsitemap.xml\\n.git\\n.env\\nreadme\\nlicense\\nhelp\\nabout\\ncontact\\nnews\\nproducts\\ncategories\\nsearch\\ncart\\nuser\\nusers\\naccount\\nimages2\\nincludes\\ninclude\\ntmp\\ntemp\\nlogs\n"
	}
});
