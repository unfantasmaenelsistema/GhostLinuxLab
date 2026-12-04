// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "gobuster",
	"title": "Gobuster",
	"desc": "Fuerza bruta de directorios y subdominios",
	"icon": "📂",
	"colors": [
	 "#16a34a",
	 "#052e16"
	],
	"net": true,
	"intro": [
	 "Busca rutas ocultas con una lista de palabras (common.txt, en esta carpeta).",
	 "$ gobuster dir -u http://testphp.vulnweb.com -w common.txt -t 10",
	 "$ gobuster dir -u http://testphp.vulnweb.com -w common.txt -x php,txt -t 10"
	],
	"files": {
	 "common.txt": "admin\\nlogin\\ntest\\nindex\\nimages\\nimg\\ncss\\njs\\nassets\\nstatic\\nupload\\nuploads\\nfiles\\nbackup\\nold\\nnew\\ndev\\napi\\nprivate\\nsecret\\nconfig\\nconf\\ndata\\ndb\\ndatabase\\ncgi-bin\\nwp-admin\\nwp-content\\nphpmyadmin\\nrobots.txt\\nsitemap.xml\\n.git\\n.env\\nreadme\\nlicense\\nhelp\\nabout\\ncontact\\nnews\\nproducts\\ncategories\\nsearch\\ncart\\nuser\\nusers\\naccount\\nimages2\\nincludes\\ninclude\\ntmp\\ntemp\\nlogs\n"
	}
});
