# Reto 12 - Cookie de rol manipulable en el cliente.
import base64
from http.server import ThreadingHTTPServer, BaseHTTPRequestHandler
FLAG = base64.b64decode("R0xMe2Nvb2tpZXNfZW5fZWxfY2xpZW50ZV9ub19zZV9jb25maWFufQ==").decode()

class H(BaseHTTPRequestHandler):
    def _r(self, c, b, extra=None):
        b = b.encode()
        self.send_response(c); self.send_header("Content-Type", "text/html; charset=utf-8"); self.send_header("Content-Length", str(len(b)))
        for k, v in (extra or []): self.send_header(k, v)
        self.end_headers(); self.wfile.write(b)
    def rol(self):
        for p in self.headers.get("Cookie", "").split(";"):
            k, _, v = p.strip().partition("=")
            if k == "rol":
                try: return base64.b64decode(v).decode()
                except Exception: return ""
        return ""
    def do_GET(self):
        p = self.path.split("?")[0]
        if p == "/admin":
            if self.rol() == "admin": self._r(200, "<h1>Panel de administracion</h1><p>Bandera: %s</p>" % FLAG)
            else: self._r(403, "<h1>403</h1><p>Solo administradores.</p>")
        else:
            self._r(200, "<h1>Intranet</h1><p>Hola, usuario. <a href='/admin'>Admin</a></p>", [("Set-Cookie", "rol=" + base64.b64encode(b"user").decode() + "; Path=/")])
    def log_message(self, *a): pass

ThreadingHTTPServer(("127.0.0.1", 8084), H).serve_forever()
