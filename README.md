# GhostLinux Lab

Linux real en el navegador para practicar comandos sin VirtualBox: **Kali**, **Debian 13** y **Alpine**, con terminal, sudo sin contraseña y herramientas de pentesting. Todo corre en la máquina del alumno (WebAssembly), sin servidor. Interfaz ES/EN y modo claro/oscuro. Parte de [Ghost Academy](https://www.unfantasmaenelsistema.com).

Motor: [unkernel](https://github.com/pithings/unkernel) (kernel Linux compilado a WebAssembly, programas aarch64 sin modificar).

## Qué es

Un **escritorio** completo (panel, lanzador, ventanas, varias terminales) con **Kali** y 13 **retos con bandera** y 8 **prácticas guiadas** con verificación automática (reconocimiento, web, SQLi, fuerza bruta, netcat, find/grep, logs, hashes, forense, escalada de privilegios, ZIP, cookies, path traversal), todo en español y sin conexión a Internet. Está basado en la página de unkernel; ver [desktop/README.md](desktop/README.md). La carpeta `site/` es la primera versión (solo terminal) y ya no se publica.

## Límites

- Los ficheros del alumno se guardan en el navegador (almacenamiento del sitio, OPFS): sobreviven a recargar, no a borrar los datos del sitio.
- Sin red hacia fuera (ni `apt`, ni `pip`); sí `localhost`, que es lo que usan los retos. Sin ICMP (ping) ni sockets crudos.
- Más lento que una máquina real (`nmap -sV` y `sqlmap` completo pueden tardar minutos). Navegador reciente (Chrome/Edge; JSPI).
- La vista previa HTTP del sistema invitado no funciona en una subcarpeta (service worker en la raíz).

## Estructura

```
desktop/         el escritorio: overlay sobre unkernel, retos (retos/*.py + gen_retos.py), build.mjs, htaccess.txt
image/           build_kali.sh: construye kali.erofs (en WSL, con sudo)
deploy.py        ZIP con solo lo cambiado del escritorio para subir al hosting
site/, src/      primera version (solo terminal), obsoleta
```

Las imágenes `site/distros/*.erofs` **no están en git** (Kali pesa 176 MB). Alpine y Debian salen de los [releases de unkernel](https://github.com/pithings/unkernel/releases) (los mismos que descarga `npx unkernel`); Kali se genera con `image/build_kali.sh`.

## Desarrollo local

```powershell
python desktop/setup.py          # clona unkernel, aplica el overlay, instala dependencias
python desktop/gen_retos.py      # regenera los retos
node desktop/build.mjs           # build estatico en desktop/_src/web/.output/public
node desktop/serve-test.mjs 8103 # sirve bajo /11_Recursos/Cursos/GhostLinux/lab/ con COOP/COEP y Range
```

## Imagen de Kali

En WSL (Kali o Debian) con `debootstrap`, `qemu-user-static`, `binfmt-support`, `erofs-utils` y `kali-archive-keyring`, y un clon de `pithings/unkernel` en `~/unkernel` (se reutilizan sus ficheros de arranque):

```bash
bash image/build_kali.sh      # deja ~/kali-build/kali.erofs
```

Copia el resultado a `desktop/_distros/kali.erofs` y actualiza `distros.json` (tamano y sha256).

## Despliegue en el hosting

```powershell
python deploy.py --all        # primera vez: ZIP completo
python deploy.py              # despues: solo lo que cambio
python deploy.py --done       # tras subirlo, marca el hosting al dia
```

El ZIP queda en `../_subir_academy`; descomprímelo en la raíz de la academia (cae en `11_Recursos/Cursos/GhostLinux/lab/`). Si trae `_BORRAR_DEL_HOSTING.txt`, borra esos ficheros. `site/.htaccess` sirve `.wasm`/`.mjs` con su tipo, mantiene los rangos HTTP (sin gzip en `.erofs`/`.wasm`) y desactiva el listado de carpetas. Las imágenes se leen por trozos: el alumno no descarga los 176 MB.

## Licencia

MIT (código propio). Los componentes de `site/vendor` conservan su licencia: SDK de unkernel MIT, kernel GPL-2.0; las distribuciones de las imágenes, la de sus paquetes.
