// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
// Una herramienta de Kali en el lanzador: abre una pestana de terminal con una
// guia corta en espanol (ejemplos para copiar) y deja un bash interactivo en
// la carpeta de la app. Solo corre en la imagen de Kali: sus paquetes ya vienen
// instalados (packages.kali = []).
import type { AppFiles, AppIcon, TerminalApp } from "../types.ts";

const q = (s: string) => `'${s.replace(/'/g, `'\\''`)}'`;

export interface KaliTool {
	id: string;
	title: string;
	desc: string;
	icon: string | AppIcon;
	colors: [string, string];
	/** Necesita red (Wisp). */
	net?: boolean;
	/** Ficheros de apoyo, en la carpeta de la app. */
	files?: AppFiles;
	/** Lineas de la guia; "$ cmd" se pinta como comando. */
	intro: string[];
	/** Comandos antes de la guia (p. ej. arrancar servicios de un reto). */
	pre?: string[];
}

export function tool(t: KaliTool): TerminalApp {
	const lines = ["", `\x1b[1;32m${t.title}\x1b[0m  \x1b[2m${t.desc}\x1b[0m`, "", ...t.intro, "", "\x1b[2mSolo contra objetivos que tengas autorizacion para probar. Ctrl-D cierra.\x1b[0m", ""];
	const text = lines.map((l) => l.replace(/^\$ (.*)$/, "  \x1b[36m$ $1\x1b[0m")).join("\n") + "\n";
	return {
		id: `kali-${t.id}`,
		title: t.title,
		desc: t.desc,
		icon: t.icon,
		colors: t.colors,
		needs: t.net ? { net: true } : undefined,
		packages: { kali: [] },
		files: { ...(t.files as Record<string, string> | undefined), "LEEME.txt": text },
		commands: [...(t.pre ?? []), "clear", "cat LEEME.txt", "exec bash -l"],
	};
}
