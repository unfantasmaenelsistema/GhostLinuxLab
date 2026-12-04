// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "dns",
	"title": "DNS y Whois",
	"desc": "Reconocimiento: dig, whois y host",
	"icon": "🌐",
	"colors": [
	 "#2563eb",
	 "#172554"
	],
	"net": true,
	"intro": [
	 "Quien es el dominio y a que apunta.",
	 "$ dig +short example.com",
	 "$ dig example.com MX +short",
	 "$ whois example.com | head -20"
	]
});
