# Reto 2 - Web oculta: directorios sin enlazar (gobuster / ffuf).
import base64
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
FLAG = base64.b64decode("R0xMe3JvYm90c19ub19lc191bl9lc2N1ZG99").decode()

def pag(t, c=200):
    return c, ("<!doctype html><meta charset=utf-8><title>Ghost Corp</title><body style='font-family:sans-serif'>%s</body>" % t).encode(), "text/html; charset=utf-8"

RUTAS = {
    "/": pag("<h1>Intranet de Ghost Corp</h1><p>Bienvenido. Nada que ver aqui.</p>"),
    "/robots.txt": (200, b"User-agent: *\nDisallow: /privado/\n", "text/plain"),
    "/privado/": pag("<h2>Privado</h2><p>Solo personal. (Aqui no hay nada util.)</p>"),
    "/login": pag("<h2>Login</h2><p>Acceso deshabilitado.</p>"),
    "/admin": pag("<h2>403</h2><p>Zona restringida.</p>", 403),
    "/images/": pag("<p>Sin imagenes.</p>"),
    "/backup/": pag("<h2>Index of /backup</h2><ul><li><a href='config.old'>config.old</a></li></ul>"),
    "/backup/config.old": (200, ("# config antigua\ndb_user=app\ndb_pass=cambiar_esto\n# nota del admin: bandera = %s\n" % FLAG).encode(), "text/plain"),
}

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        p = self.path.split("?")[0]
        if p in ("/privado", "/backup", "/images"):
            self.send_response(301); self.send_header("Location", p + "/"); self.end_headers(); return
        c, b, t = RUTAS.get(p, pag("<h2>404</h2>", 404))
        self.send_response(c); self.send_header("Content-Type", t); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8081), H).serve_forever()
