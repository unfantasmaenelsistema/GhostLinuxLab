// SPDX-License-Identifier: MIT
// Ghost Academy: traduccion al espanol de la interfaz de unkernel, en tiempo de ejecucion.
// Traduce por coincidencia exacta (DICT) o por patron (RULES) los nodos de texto y los atributos
// aria-label, title y placeholder, y vigila los cambios del DOM. Lo que no esta aqui queda en ingles.

const DICT: Record<string, string> = {
	// Panel, lanzador, bandeja
	"Application Launcher": "Lanzador de aplicaciones", "Configure Application Launcher…": "Configurar el lanzador…", "Keep Open": "Mantener abierto",
	"Categories": "Categorías", "Favorites": "Favoritos", "All Applications": "Todas las aplicaciones", "Applications": "Aplicaciones", "Places": "Lugares",
	"Search": "Buscar", "Search…": "Buscar…", "Sleep": "Suspender", "Restart": "Reiniciar", "Task Manager": "Administrador de tareas",
	"System Tray": "Bandeja del sistema", "Transfers": "Transferencias", "Show hidden icons": "Mostrar iconos ocultos", "Peek at Desktop": "Mostrar el escritorio",
	"Show resources": "Mostrar recursos", "Resources widget": "Widget de recursos", "Panel": "Panel", "Quick settings": "Ajustes rápidos",
	"Control Center": "Centro de control", "Running": "En marcha", "Booting": "Arrancando", "Idle": "Inactivo",
	"System": "Sistema", "Tools": "Herramientas", "Runtimes": "Lenguajes", "Servers": "Servidores", "Linux": "Linux", "Browsers": "Navegadores",
	"Desktop": "Escritorio", "Games": "Juegos", "Media": "Multimedia", "Graphics": "Gráficos", "AI": "IA", "Retos": "Retos",
	"Terminal": "Terminal", "Settings": "Ajustes", "Settings…": "Ajustes…", "System…": "Sistema…", "Console": "Consola", "Console — Terminal": "Consola — Terminal",
	"Terminals": "Terminales", "New Tab": "Pestaña nueva", "Preview": "Vista previa", "Panel: window menu": "Panel: menú",
	// Ventanas
	"Minimize": "Minimizar", "Maximize": "Maximizar", "Close": "Cerrar", "Reset": "Restablecer", "Clear": "Borrar", "Copy": "Copiar", "Paste": "Pegar",
	"Full screen": "Pantalla completa", "Full screen: the page without the browser's bars": "Pantalla completa: la página sin las barras del navegador",
	"Settings sections": "Secciones de ajustes", "System sections": "Secciones del sistema",
	"A new terminal tab with its own shell": "Una pestaña de terminal nueva con su propio shell",
	"Paste into the terminal…": "Pegar en el terminal…", "Send files…": "Enviar ficheros…", "Send": "Enviar", "Export": "Exportar", "Import…": "Importar…", "Connect…": "Conectar…",
	"Add device…": "Añadir dispositivo…", "Network settings…": "Ajustes de red…", "Pick files of the host to copy into the guest's ~/Downloads": "Elige ficheros de tu equipo para copiarlos a ~/Downloads de Kali",
	"Close the current terminal tab (asks first)": "Cerrar la pestaña de terminal actual (pregunta antes)",
	"New Terminal window, with a new terminal in it": "Ventana de terminal nueva, con un terminal dentro",
	"Reboot": "Reiniciar", "Reboot (asks first)": "Reiniciar (pregunta antes)", "Copy diagnostics": "Copiar diagnóstico", "Diagnostics text": "Texto de diagnóstico",
	// Sistema
	"Overview": "Resumen", "Environment": "Entorno", "Kernel log": "Registro del kernel", "Errors": "Errores", "Memory": "Memoria", "CPUs": "CPU",
	"System: the state, the boot, the environment": "Sistema: el estado, el arranque, el entorno",
	"System, Kernel log": "Sistema, registro del kernel", "System, Errors": "Sistema, errores", "System, Environment: browser, memory, storage, JIT": "Sistema, entorno: navegador, memoria, almacenamiento, JIT",
	"About": "Acerca de", "About unkernel": "Acerca de unkernel", "About: credits and the build (in Settings)": "Acerca de: créditos y versión (en Ajustes)",
	// Ajustes
	"Machine": "Máquina", "Distro": "Distribución", "Storage": "Almacenamiento", "Network": "Red", "Display and sound": "Pantalla y sonido", "Serial ports": "Puertos serie",
	"Bluetooth": "Bluetooth", "USB devices": "Dispositivos USB", "Session": "Sesión", "Keyboard": "Teclado", "Theme": "Tema", "Wallpaper": "Fondo de pantalla",
	"Colours": "Colores", "Font size": "Tamaño de letra", "Guest": "Sistema invitado", "Data disk": "Disco de datos", "Disk size": "Tamaño del disco",
	"Host name": "Nombre del equipo", "Kernel command line": "Línea de comandos del kernel", "Verbose boot": "Arranque detallado", "Safe mode": "Modo seguro",
	"Options apply when you reboot": "Las opciones se aplican al reiniciar", "The desktop, the theme and the wallpaper. Applied at once.": "El escritorio, el tema y el fondo. Se aplica al momento.",
	"The virtual machine and the kernel. Applied when you reboot.": "La máquina virtual y el kernel. Se aplica al reiniciar.", "What this browser offers the kernel.": "Lo que tu navegador ofrece al kernel.",
	"Start /data again from an empty file system": "Empezar /data de nuevo con un sistema de ficheros vacío", "Replace /data with an exported file": "Sustituir /data por un fichero exportado",
	"boot without your changes: the plain image as the root": "arrancar sin tus cambios: la imagen limpia como raíz",
	"Saved in this browser (OPFS)": "Guardado en este navegador (OPFS)", "Site storage": "Almacenamiento del sitio", "other site data": "otros datos del sitio",
	"Ask before closing": "Preguntar antes de cerrar", "Suspend in the background": "Suspender en segundo plano", "Suspend": "Suspender", "After 30 s": "Tras 30 s", "After 5 min": "Tras 5 min", "At once": "Al instante",
	"Keyboard shortcuts": "Atajos de teclado", "Shortcuts work anywhere:": "Los atajos funcionan en cualquier sitio:", "Extra keys": "Teclas extra",
	"Light": "Claro", "Dark": "Oscuro", "Default": "Predeterminado", "Auto": "Automático", "Off": "Apagado", "Unavailable": "No disponible", "None (base shell)": "Ninguna (shell básico)",
	"Random wallpaper": "Fondo aleatorio", "See-through window": "Ventana translúcida", "the desktop shows through, blurred": "el escritorio se ve al fondo, difuminado",
	"Network mode": "Modo de red", "Network: off": "Red: apagada", "Sound: idle": "Sonido: inactivo", "Sound": "Sonido", "Microphone": "Micrófono", "Camera": "Cámara", "Mute": "Silenciar",
	"No network device (this boot)": "Sin dispositivo de red (este arranque)", "No network device this boot: the guest is not connected": "Sin dispositivo de red en este arranque: el sistema no está conectado",
	"The guest: no network device this boot": "El sistema: sin dispositivo de red en este arranque", "Port": "Puerto", "Adapter": "Adaptador", "Reboot and join": "Reiniciar y unirse",
	"Guest web servers": "Servidores web del sistema", "Worker thread": "Hilo de trabajo", "always on with several CPUs": "siempre activo con varias CPU", "4 CPUs (suggested)": "4 CPU (sugerido)",
	"JIT compiler": "Compilador JIT", "hot guest code to WebAssembly": "el código caliente del sistema, a WebAssembly", "Monitor in System": "Monitor en Sistema",
	// Descripciones de ajustes
	"The data disk: /data and your changes to the root, kept in this browser.": "El disco de datos: /data y tus cambios en el sistema, guardados en este navegador.",
	"The root file system the guest boots. Applied when you reboot.": "El sistema de ficheros raíz que arranca Kali. Se aplica al reiniciar.",
	"The guest's internet, and its web servers in a browser window.": "Internet del sistema y sus servidores web en una ventana del navegador.",
	"The guest's Bluetooth adapter, and the devices it can find. Applied at once.": "El adaptador Bluetooth del sistema y los dispositivos que encuentra. Se aplica al momento.",
	"This browser's USB devices on the guest's USB ports. Applied at once.": "Los dispositivos USB de este navegador en los puertos USB del sistema. Se aplica al momento.",
	"This browser's serial devices as the guest's /dev/ttyACM ports. Applied at once.": "Los dispositivos serie de este navegador como puertos /dev/ttyACM. Se aplica al momento.",
	"The stages, the environment, the errors and the last 300 log lines, as text.": "Las fases, el entorno, los errores y las últimas 300 líneas del registro, como texto.",
	"The state, the boot, the environment, the kernel log and errors": "El estado, el arranque, el entorno, el registro del kernel y los errores",
	"Saving the running system when the tab is hidden or closed.": "Guarda el sistema en marcha al ocultar o cerrar la pestaña.",
	"Grows when you reboot, never shrinks; space is used as /data fills": "Crece al reiniciar y nunca se reduce; el espacio se usa según se llena /data",
	"Download /data as a .kwsparse.gz file": "Descargar /data como fichero .kwsparse.gz", "None (internet through Wisp)": "Ninguna (internet por Wisp)", "Off (default)": "Apagado (por defecto)",
	"Settings: the machine, distro, storage, network, display, session": "Ajustes: máquina, distribución, almacenamiento, red, pantalla, sesión",
	"Black": "Negro", "Photos": "Fotos", "Photos come from": "Las fotos vienen de", "Random photo, a new one each load": "Foto aleatoria, una nueva en cada carga",
	"Move between the list and the controls": "Moverse entre la lista y los controles", "Display": "Pantalla",
	"Debian": "Debian", "Alpine": "Alpine", "Ubuntu": "Ubuntu", "Kali": "Kali",
	"New terminal tab (Ctrl-A n); right click or hold: new window (Ctrl-A N)": "Pestaña de terminal nueva (Ctrl-A n); clic derecho o mantener: ventana nueva (Ctrl-A N)",
	"Settings, Machine, distro, storage, network, display and sound, serial ports, Bluetooth, session, keyboard": "Ajustes: máquina, distribución, almacenamiento, red, pantalla y sonido, puertos serie, Bluetooth, sesión, teclado",
	"Machine, distro, storage, network, display and sound, serial ports, Bluetooth, session, keyboard": "Máquina, distribución, almacenamiento, red, pantalla y sonido, puertos serie, Bluetooth, sesión, teclado",
	"In Settings and System": "En Ajustes y Sistema", "Ctrl-A: the page's shortcuts": "Ctrl-A: los atajos de la página",
	"Off (no Bluetooth in the guest)": "Apagado (sin Bluetooth en el sistema)", "Off: needs the network": "Apagado: necesita red",
	"Pick a Bluetooth device for the guest": "Elige un dispositivo Bluetooth para el sistema", "Pick a USB device for the guest": "Elige un dispositivo USB para el sistema", "Pick a serial device for the guest": "Elige un dispositivo serie para el sistema",
	"With text selected, Ctrl-C copies instead of sending ^C; Ctrl-Shift-C always copies.": "Con texto seleccionado, Ctrl-C copia en lugar de enviar ^C; Ctrl-Shift-C siempre copia.",
	"Press Escape, then Tab to move focus out of the terminal, or Shift+Tab to move focus backward.": "Pulsa Escape y luego Tab para sacar el foco del terminal, o Shift+Tab para ir hacia atrás.",
	"The page's settings: boot options, storage, network, devices, the desktop": "Los ajustes: arranque, almacenamiento, red, dispositivos y escritorio",
	"The machine: its state, resources, processes and the boot": "La máquina: su estado, recursos, procesos y arranque",
	"New Terminal": "Terminal nuevo", "A new Terminal window": "Una ventana de terminal nueva", "Kernel Log": "Registro del kernel", "The kernel's messages": "Los mensajes del kernel",
	"Keyboard Shortcuts": "Atajos de teclado", "Every shortcut of the page": "Todos los atajos de la página",
	"Settings, Desktop: the wallpaper and the desktop's look": "Ajustes, escritorio: el fondo y el aspecto del escritorio", "Resume": "Reanudar", "Previous": "Anterior",
	"Back to the first page": "Volver a la primera página", "Home": "Inicio", "Open in a new tab": "Abrir en una pestaña nueva", "Open the docs in a new tab": "Abrir la ayuda en una pestaña nueva", "unkernel's documentation": "Ayuda de GhostLinux Lab",
	// Arranque (consola)
	"] Checked browser features": "] Comprobadas las funciones del navegador", "] Compiled the kernel": "] Kernel compilado", "] Started Linux": "] Linux iniciado", "] Started Kali": "] Kali iniciado",
	"] Starting Linux": "] Iniciando Linux", "] Found the base initramfs (1.5 MiB)": "] Encontrado el initramfs base (1,5 MiB)",
	"Booted in": "Arrancado en", "Source": "Código", "press": "pulsa", "Apps": "Apps", "Welcome to Kali GNU/Linux Rolling on unkernel (aarch64)": "Bienvenido a Kali GNU/Linux Rolling sobre unkernel (aarch64)",
	// Ventana Kali y miscelanea
	"Made with": "Hecho con", "Built on": "Basado en", "full credits": "créditos completos", "licenses": "licencias", "sponsored by": "patrocinado por",
	"Windows 2000": "Windows 2000", "KDE Plasma": "KDE Plasma", "GNOME": "GNOME",
};

const RULES: [RegExp, string][] = [
	[/^(.+): window menu$/, "$1: menú de la ventana"],
	[/^Control Center: Running$/, "Centro de control: en marcha"], [/^Control Center: Booting$/, "Centro de control: arrancando"],
	[/^Control Center: (.+)$/, "Centro de control: $1"],
	[/^Terminal (\d+) \(not open\) \((.+)\)$/, "Terminal $1 (cerrado) ($2)"],
	[/^Terminal (\d+), (\d+) terminals?$/, "Terminal, $2 terminales"],
	[/^Terminal, (\d+) terminals?$/, "Terminal, $1 terminales"],
	[/^Terminal 0: the console(.*)$/, "Terminal 0: la consola$1"], [/^The console, terminal 0(.*)$/, "La consola, terminal 0$1"],
	[/^(.+), terminal (\d+) \((.+)\)$/, "$1, terminal $2 ($3)"],
	[/^Memory (\d+) of (\d+) MiB in use \((\d+)%\)(.*)$/, "Memoria: $1 de $2 MiB en uso ($3 %)$4"],
	[/^Memory: not sampled \(booting\)(.*)$/, "Memoria: sin medir (arrancando)$1"], [/^CPU: not sampled \(booting\)$/, "CPU: sin medir (arrancando)"],
	[/^CPU: measuring…$/, "CPU: midiendo…"], [/^CPU (.+) · load (.+) · (\d+) CPUs$/, "CPU $1 · carga $2 · $3 CPU"],
	[/^on (\d+) CPUs$/, "con $1 CPU"], [/^\] Allocated (\d+) MiB of memory$/, "] Reservados $1 MiB de memoria"],
	[/^\] Downloaded (.+), ([\d.]+) MiB$/, "] Descargado $1, $2 MiB"], [/^\] Attached the (\w+) image \((.+), streamed\)$/, "] Imagen de $1 conectada ($2, por trozos)"],
	[/^\] Attached the data disk (\S+) \((.+)\)$/, "] Disco de datos $1 conectado ($2)"],
	[/^\] Downloading the kernel, (.+)$/, "] Descargando el kernel, $1"], [/^(.+) in OPFS$/, "$1 en OPFS"], [/^new$/, "nuevo"],
	[/^(.+): the launcher \(again closes it\)(.*)$/, "$1: el lanzador (otra vez lo cierra)$2"],
	[/^Apps: the launcher \(again closes it\)(.*)$/, "Apps: el lanzador (otra vez lo cierra)$1"],
	
	[/^Starting (\w+)… (\d+) %: show the boot stages$/, "Iniciando $1… $2 %: ver las fases del arranque"], [/^Starting (\w+)…$/, "Iniciando $1…"],
	[/^Disk size: (.+)$/, "Tamaño del disco: $1"], [/^Disk size in GiB$/, "Tamaño del disco en GiB"],
	[/^(.+) opens once the system is running$/, "$1, se abre cuando el sistema esté en marcha"],
	[/^Site storage: data disk (.+), other site data (.+)$/, "Almacenamiento del sitio: disco de datos $1, otros datos $2"],
	[/^data disk: (.+)$/, "disco de datos: $1"], [/^(.+) used of (.+)$/, "$1 usados de $2"],
	[/^Reboot \(asks first\) \((.+)\)$/, "Reiniciar (pregunta antes) ($1)"], [/^Copy diagnostics \((.+)\)$/, "Copiar diagnóstico ($1)"],
	[/^Close the current terminal tab \(asks first\) \((.+)\)$/, "Cerrar la pestaña de terminal actual (pregunta antes) ($1)"],
	[/^New Terminal window, with a new terminal in it \((.+)\)$/, "Ventana de terminal nueva, con un terminal dentro ($1)"],
	[/^About: credits and the build \(in Settings\) \((.+)\)$/, "Acerca de: créditos y versión (en Ajustes) ($1)"],
	[/^Settings, Keyboard: this list \((.+)\)$/, "Ajustes, teclado: esta lista ($1)"], [/^Settings, Storage: the data disk \((.+)\)$/, "Ajustes, almacenamiento: el disco de datos ($1)"],
	[/^System, Kernel log \((.+)\)$/, "Sistema, registro del kernel ($1)"], [/^System, Errors \((.+)\)$/, "Sistema, errores ($1)"],
	[/^System: the state, the boot, the environment \((.+)\)$/, "Sistema: el estado, el arranque, el entorno ($1)"],
	[/^Close (\S+)$/, "Cerrar $1"], [/^Auto \((.+)\)$/, "Automático ($1)"],
];

const SEG: Record<string, string> = {
	"Keyboard": "teclado", "Storage": "almacenamiento", "Environment": "entorno", "Errors": "errores", "Kernel log": "registro del kernel",
	"this list": "esta lista", "the data disk": "el disco de datos", "the machine, distro, storage, network, display, session": "máquina, distribución, almacenamiento, red, pantalla, sesión",
	"browser, memory, storage, JIT": "navegador, memoria, almacenamiento, JIT", "the display": "la pantalla",
};
const seg = (x: string) => SEG[x] ?? x;
RULES.push(
	[/^Settings, (.+): (.+?)( \(.+\))?$/, "Ajustes, $1: $2$3"],
	[/^Settings: (.+?)( \(.+\))?$/, "Ajustes: $1$2"],
	[/^System, (.+?)( \(.+\))?$/, "Sistema, $1$2"],
);
const ATTRS = ["aria-label", "title", "placeholder"];

function tr(s: string): string | null {
	const t = s.trim();
	if (t.length < 2) return null;
	let r: string | undefined = DICT[t];
	if (r === undefined) {
		for (const [re, to] of RULES) if (re.test(t)) { r = t.replace(re, to); break; }
	}
	if (r === undefined || r === t) return null;
	r = r.replace(/^(.+): menú de la ventana$/, (_m, x: string) => (DICT[x] ?? x) + ": menú de la ventana");
	if (/^(Ajustes|Sistema)[,:] /.test(r)) r = r.replace(/(Keyboard|Storage|Environment|Errors|Kernel log|this list|the data disk|the machine, distro, storage, network, display, session|browser, memory, storage, JIT)/g, (m) => seg(m));
	return s.replace(t, r);
}

function fixNode(n: Node): void {
	if (n.nodeType === Node.TEXT_NODE) {
		if (n.parentElement?.closest(".term-grid")) return; // el contenido del terminal no se toca
		const v = n.nodeValue ?? "";
		const r = tr(v);
		if (r !== null) n.nodeValue = r;
		return;
	}
	if (n.nodeType !== Node.ELEMENT_NODE) return;
	const el = n as Element;
	for (const a of ATTRS) {
		const v = el.getAttribute(a);
		if (v) { const r = tr(v); if (r !== null) el.setAttribute(a, r); }
	}
	for (const c of Array.from(el.childNodes)) fixNode(c);
}

let started = false;
export function startSpanish(): void {
	if (started || typeof document === "undefined") return;
	started = true;
	const obs = new MutationObserver((muts) => {
		for (const m of muts) {
			if (m.type === "childList") m.addedNodes.forEach(fixNode);
			else if (m.type === "characterData") fixNode(m.target);
			else if (m.type === "attributes") fixNode(m.target);
		}
		obs.takeRecords(); // descarta los cambios propios
	});
	const go = () => {
		fixNode(document.body);
		obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
	};
	if (document.body) go(); else document.addEventListener("DOMContentLoaded", go);
}
startSpanish();
