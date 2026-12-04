// Dev server del escritorio GhostLinux Lab (Vite) con el kernel del paquete npm y nuestras imagenes.
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(here, "../node_modules/unkernel/dist");
process.env.KW_KERNEL = path.join(dist, "unkernel.wasm");
process.env.KW_DISTROS = path.join(here, "_distros");
process.env.KW_GL = dist;
process.env.KW_VK = dist;
const web = path.join(here, "_src/web");
process.chdir(web);
process.argv = [process.argv[0], "vite", "--port", "8101", "--host", "127.0.0.1", "--strictPort"];
await import(pathToFileURL(path.join(web, "node_modules/vite/bin/vite.js")).href);
