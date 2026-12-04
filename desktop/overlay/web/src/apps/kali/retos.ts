// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Retos" (CTF locales con bandera, sin red).
import { defineGroup } from "../types.ts";
import reto1 from "./retos/reto1.ts";
import reto2 from "./retos/reto2.ts";
import reto3 from "./retos/reto3.ts";
import reto4 from "./retos/reto4.ts";
import reto5 from "./retos/reto5.ts";
import reto6 from "./retos/reto6.ts";
import reto7 from "./retos/reto7.ts";
import reto8 from "./retos/reto8.ts";
import reto9 from "./retos/reto9.ts";
import reto10 from "./retos/reto10.ts";
import reto11 from "./retos/reto11.ts";
import reto12 from "./retos/reto12.ts";
import reto13 from "./retos/reto13.ts";

export default defineGroup({
	id: "retos", title: "Retos", desc: "13 CTF locales con bandera: reconocimiento, web, SQLi, fuerza bruta, netcat, logs, hashes, forense, privilegios, ZIP, cookies, path traversal",
	// Una bandera.
	icon: { svg: '<path fill="currentColor" d="M6 2h2v20H6z"/><path fill="currentColor" d="M9 3h11l-3 4.5L20 12H9z"/>' },
	colors: ["#f59e0b", "#451a03"],
}, [reto1, reto2, reto3, reto4, reto5, reto6, reto7, reto8, reto9, reto10, reto11, reto12, reto13]);
