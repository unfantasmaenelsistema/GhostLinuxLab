# Escritorio GhostLinux Lab

Versión "escritorio" de GhostLinux Lab: la página de [unkernel](https://github.com/pithings/unkernel) (React + Vite, licencia MIT; un escritorio con panel, lanzador, ventanas y varias terminales) con la marca de Ghost Academy y un lanzador de herramientas de Kali.

No se copia todo el código de unkernel: `overlay/` contiene solo los ficheros que cambiamos o añadimos sobre el tag `v0.3.0-261202-b033dc7`; `setup.py` clona ese tag y los copia encima.

## Qué cambia respecto a unkernel

- **Marca:** título, iconos, manifiesto, cabecera del menú, aviso de arranque y "Acerca de" (mantiene el crédito a unkernel y su licencia). Fondo por defecto "Ghost Academy" (CSS + logo, sin descargar fotos).
- **Kali por defecto** (`?distro=kali`) y grupo **Kali** en el lanzador y el Dock (`overlay/web/src/apps/kali/`): Nmap, sqlmap, Gobuster, ffuf, Nikto, Hydra, Ncat, DNS y Whois, Hashes y Python. Cada una abre una pestaña con una guía en español (`LEEME.txt`) y un bash en su carpeta. Solo corren en la imagen de Kali.
- **Parche de Windows** en `web/scripts/kernel-plugin.ts` (rutas `/@fs/C:/…`).

## Uso en local

```powershell
npm install                       # en la raíz del repo (unkernel.wasm)
python desktop/setup.py           # clona unkernel, aplica la capa, pnpm install, prepara las imágenes
node desktop/dev.mjs              # http://127.0.0.1:8101
```

Las imágenes `site/distros/*.erofs` no están en git (ver README principal).

## Pendiente

- Build estático para el hosting (base relativa en la subcarpeta, cabeceras COOP/COEP para multi-CPU).
- Proxy Wisp propio con lista de destinos permitidos (el de unkernel solo admite sus orígenes).
- Interfaz de unkernel en inglés (Ajustes, menús): solo la marca y las apps de Kali están en español.
