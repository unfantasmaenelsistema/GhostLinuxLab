// SPDX-License-Identifier: MIT
// Ghost Academy: grupo "Practicas" (lecciones guiadas de Linux con verificacion automatica).
import { defineGroup } from "../types.ts";
import leccion1 from "./lecciones/leccion1.ts";
import leccion2 from "./lecciones/leccion2.ts";
import leccion3 from "./lecciones/leccion3.ts";
import leccion4 from "./lecciones/leccion4.ts";
import leccion5 from "./lecciones/leccion5.ts";
import leccion6 from "./lecciones/leccion6.ts";
import leccion7 from "./lecciones/leccion7.ts";
import leccion8 from "./lecciones/leccion8.ts";

export default defineGroup({
	id: "practicas", title: "Prácticas", desc: "8 lecciones guiadas de Linux con verificación automática",
	// Un libro abierto.
	icon: { svg: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 6.5C10.3 5 7.9 4.5 3.5 4.5v14c4.4 0 6.8.5 8.5 2 1.7-1.5 4.1-2 8.5-2v-14c-4.4 0-6.8.5-8.5 2ZM12 6.5v14"/>' },
	colors: ["#3b82f6", "#172554"],
}, [leccion1, leccion2, leccion3, leccion4, leccion5, leccion6, leccion7, leccion8]);
