// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
// Carpeta del lanzador "Kali": herramientas de seguridad que ya vienen en la imagen de Kali.
import { defineGroup } from "../types.ts";
import nmap from "./nmap.ts";
import sqlmap from "./sqlmap.ts";
import gobuster from "./gobuster.ts";
import ffuf from "./ffuf.ts";
import nikto from "./nikto.ts";
import hydra from "./hydra.ts";
import ncat from "./ncat.ts";
import dns from "./dns.ts";
import hashes from "./hashes.ts";
import python from "./python.ts";

export default defineGroup({
	id: "kali", title: "Kali", desc: "Herramientas de seguridad de Kali Linux: nmap, sqlmap, gobuster, hydra...",
	// Un escudo.
	icon: { svg: '<path fill="currentColor" d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z"/><path fill="none" stroke="#06231a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m8.5 12 2.5 2.5 4.5-5"/>' },
	colors: ["#38e8b0", "#0b3b2e"],
}, [nmap, sqlmap, gobuster, ffuf, nikto, hydra, ncat, dns, hashes, python]);
