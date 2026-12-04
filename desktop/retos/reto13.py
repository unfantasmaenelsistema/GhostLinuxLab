# Reto 13 - Path traversal (lectura de ficheros fuera de la carpeta publica).
import base64, os
from urllib.parse import urlparse, parse_qs
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
FLAG = base64.b64decode("R0xMe3BhdGhfdHJhdmVyc2FsX2NsYXNpY299").decode()
B = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(B, "web", "publico")
os.makedirs(PUB, exist_ok=True)
os.makedirs(os.path.join(B, "web", "secreto"), exist_ok=True)
open(os.path.join(PUB, "info.txt"), "w").write("Bienvenido al visor de documentos.\nPrueba: /ver?f=info.txt\n")
open(os.path.join(PUB, "contacto.txt"), "w").write("contacto@ghostcorp.local\n")
open(os.path.join(B, "web", "secreto", "flag.txt"), "w").write("Bandera: %s\n" % FLAG)

class H(BaseHTTPRequestHandler):
    def do_GET(self):
        u = urlparse(self.path); q = parse_qs(u.query)
        if u.path == "/ver":
            f = q.get("f", [""])[0]
            try:
                b = open(os.path.join(PUB, f), "rb").read(); c = 200
            except Exception as e:
                b = ("Error: %s\n" % e).encode(); c = 404
        else:
            b = b"Visor de documentos. Usa /ver?f=<fichero>\n"; c = 200
        self.send_response(c); self.send_header("Content-Type", "text/plain; charset=utf-8"); self.send_header("Content-Length", str(len(b))); self.end_headers(); self.wfile.write(b)
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8085), H).serve_forever()
