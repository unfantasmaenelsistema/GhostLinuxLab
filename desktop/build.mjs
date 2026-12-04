// Compila el escritorio GhostLinux Lab a ficheros estaticos (desktop/_src/web/.output/public).
// Base relativa: funciona en una subcarpeta del hosting. Sin KW_WISP = sin red por defecto.
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, "../node_modules/unkernel/dist");
process.env.KW_KERNEL = path.join(dist, "unkernel.wasm");
process.env.KW_DISTROS = path.join(here, "_distros");
process.env.KW_GL = dist;
process.env.KW_VK = dist;
process.env.NITRO_PRESET = "static";
const web = path.join(here, "_src/web");
process.chdir(web);
process.argv = [process.argv[0], "vite", "build", "--base", "./"];
await import(pathToFileURL(path.join(web, "node_modules/vite/bin/vite.js")).href);
