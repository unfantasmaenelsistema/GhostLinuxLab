# GhostLinux Lab

Linux real en el navegador para practicar comandos sin VirtualBox: **Kali**, **Debian 13** y **Alpine**, con terminal, sudo sin contraseña y herramientas de pentesting. Todo corre en la máquina del alumno (WebAssembly), sin servidor. Interfaz ES/EN y modo claro/oscuro. Parte de [Ghost Academy](https://www.unfantasmaenelsistema.com).

Motor: [unkernel](https://github.com/pithings/unkernel) (kernel Linux compilado a WebAssembly, programas aarch64 sin modificar).

## Dos versiones

- **`site/`**: terminal sencilla (la que está publicada ahora).
- **`desktop/`**: escritorio completo (panel, lanzador, ventanas, varias terminales) basado en la página de unkernel, con la marca de Ghost Academy y herramientas de Kali. En desarrollo; ver [desktop/README.md](desktop/README.md).

## Límites

- Todo se guarda en memoria: al recargar se borra.
- Sin ICMP (ping) ni sockets crudos; sin red entrante.
- La red saliente en el navegador necesita un proxy Wisp (pendiente); de momento `apt` no funciona desde la web.
- Más lento que una máquina real. Navegador reciente (Chrome/Edge; JSPI).

## Estructura

```
site/            lo que se publica (index.html, vendor/, distros/, .htaccess)
src/             plantilla de la página (build.py inserta el logo y genera site/index.html)
image/           build_kali.sh: construye kali.erofs (en WSL, con sudo)
deploy.py        ZIP con solo lo cambiado para subir al hosting
```

Las imágenes `site/distros/*.erofs` **no están en git** (Kali pesa 176 MB). Alpine y Debian salen de los [releases de unkernel](https://github.com/pithings/unkernel/releases) (los mismos que descarga `npx unkernel`); Kali se genera con `image/build_kali.sh`.

## Desarrollo local

```powershell
npm install
python build.py
npm run serve        # http://localhost:8099 (http-server soporta Range)
```

## Imagen de Kali

En WSL (Kali o Debian) con `debootstrap`, `qemu-user-static`, `binfmt-support`, `erofs-utils` y `kali-archive-keyring`, y un clon de `pithings/unkernel` en `~/unkernel` (se reutilizan sus ficheros de arranque):

```bash
bash image/build_kali.sh      # deja ~/kali-build/kali.erofs
```

Copia el resultado a `site/distros/kali.erofs`.

## Despliegue en el hosting

```powershell
python deploy.py --all        # primera vez: ZIP completo
python deploy.py              # despues: solo lo que cambio
python deploy.py --done       # tras subirlo, marca el hosting al dia
```

El ZIP queda en `../_subir_academy`; descomprímelo en la raíz de la academia (cae en `11_Recursos/Cursos/GhostLinux/lab/`). Si trae `_BORRAR_DEL_HOSTING.txt`, borra esos ficheros. `site/.htaccess` sirve `.wasm`/`.mjs` con su tipo, mantiene los rangos HTTP (sin gzip en `.erofs`/`.wasm`) y desactiva el listado de carpetas. Las imágenes se leen por trozos: el alumno no descarga los 176 MB.

## Licencia

MIT (código propio). Los componentes de `site/vendor` conservan su licencia: SDK de unkernel MIT, kernel GPL-2.0; las distribuciones de las imágenes, la de sus paquetes.
