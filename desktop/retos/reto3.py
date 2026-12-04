# Reto 3 - Inyeccion SQL en una tienda (sqlite en memoria).
import base64, sqlite3, threading
from urllib.parse import urlparse, parse_qs
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
FLAG = base64.b64decode("R0xMe2NvbWlsbGFzX3F1ZV9hYnJlbl9wdWVydGFzfQ==").decode()

db = sqlite3.connect(":memory:", check_same_thread=False)
lock = threading.Lock()
db.executescript("""
CREATE TABLE productos(id INTEGER, nombre TEXT, precio REAL);
INSERT INTO productos VALUES (1,'Camiseta fantasma',15.0),(2,'Taza GhostLab',9.5),(3,'Pegatina Kali',2.0);
CREATE TABLE secretos(id INTEGER, bandera TEXT);
""")
db.execute("INSERT INTO secretos VALUES (1, ?)", (FLAG,))

def pag(t):
    return ("<!doctype html><meta charset=utf-8><title>Tienda Ghost</title><body style='font-family:sans-serif'><h1>Tienda Ghost</h1>%s</body>" % t).encode()

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        u = urlparse(self.path); q = parse_qs(u.query)
        if u.path == "/producto":
            pid = q.get("id", [""])[0]
            try:
                with lock:
                    fila = db.execute("SELECT nombre, precio FROM productos WHERE id=" + pid).fetchall()
                cuerpo = "".join("<p>%s - %s EUR</p>" % f for f in fila) or "<p>No existe.</p>"
            except Exception as e:
                cuerpo = "<p>Error SQL: %s</p>" % e
            b = pag(cuerpo)
        else:
            b = pag("<ul>" + "".join("<li><a href='/producto?id=%d'>Producto %d</a></li>" % (i, i) for i in (1, 2, 3)) + "</ul>")
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8082), H).serve_forever()
