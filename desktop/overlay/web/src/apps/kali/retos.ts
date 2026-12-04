// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Retos" (CTF locales con bandera, sin red).
import { defineGroup } from "../types.ts";
import reto1 from "./retos/reto1.ts";
import reto2 from "./retos/reto2.ts";
import reto3 from "./retos/reto3.ts";
import reto4 from "./retos/reto4.ts";
import reto5 from "./retos/reto5.ts";

export default defineGroup({
	id: "retos", title: "Retos", desc: "CTF locales con bandera: reconocimiento, web, SQLi, fuerza bruta, netcat",
	// Una bandera.
	icon: { svg: '<path fill="currentColor" d="M6 2h2v20H6z"/><path fill="currentColor" d="M9 3h11l-3 4.5L20 12H9z"/>' },
	colors: ["#f59e0b", "#451a03"],
}, [reto1, reto2, reto3, reto4, reto5]);
