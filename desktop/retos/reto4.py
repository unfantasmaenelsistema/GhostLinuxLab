# Reto 4 - Fuerza bruta contra un formulario de login (hydra).
import base64
from urllib.parse import parse_qs
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
FLAG = base64.b64decode("R0xMe2NvbnRyYXNlbmFfZGVfZGljY2lvbmFyaW99").decode()
CLAVE = "dragon2020"

FORM = "<h2>Panel de administracion</h2><form method=post action=/login>Usuario <input name=usuario><br>Clave <input name=clave type=text><br><button>Entrar</button></form>"

def pag(t):
    return ("<!doctype html><meta charset=utf-8><title>Panel</title><body style='font-family:sans-serif'>%s</body>" % t).encode()

class H(BaseHTTPRequestHandler):
    def _r(self, b):
        self.send_response(200); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def do_GET(self): self._r(pag(FORM))
    def do_POST(self):
        n = int(self.headers.get("Content-Length", 0))
        d = parse_qs(self.rfile.read(n).decode(errors="ignore"))
        if d.get("usuario", [""])[0] == "admin" and d.get("clave", [""])[0] == CLAVE:
            self._r(pag("<h2>Bienvenido, admin</h2><p>Bandera: %s</p>" % FLAG))
        else:
            self._r(pag(FORM + "<p style='color:red'>Credenciales incorrectas</p>"))
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8083), H).serve_forever()
