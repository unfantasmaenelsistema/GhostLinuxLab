# Reto 1 - Reconocimiento: varios servicios locales; uno escondido en un puerto raro.
import base64, socketserver, threading
FLAG = base64.b64decode("R0xMe3B1ZXJ0b19lc2NvbmRpZG9fMzEzMzd9").decode()

def servicio(banner, respuesta=b""):
    class H(socketserver.BaseRequestHandler):
        def handle(self):
            try:
                self.request.sendall(banner)
                self.request.settimeout(5)
                while True:
                    d = self.request.recv(1024)
                    if not d: break
                    if respuesta: self.request.sendall(respuesta)
            except Exception:
                pass
    return H

class S(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True

PUERTOS = {
    2121: servicio(b"220 Ghost FTP 2.3 listo\r\n", b"530 Inicia sesion primero\r\n"),
    2222: servicio(b"SSH-2.0-OpenSSH_8.4p1 GhostLab\r\n"),
    2525: servicio(b"220 mail.ghostcorp.local ESMTP\r\n", b"502 Comando no implementado\r\n"),
    31337: servicio(("GLL-SERVICIO v1.0\r\nBandera: %s\r\n" % FLAG).encode()),
}
for p, h in PUERTOS.items():
    srv = S(("127.0.0.1", p), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
threading.Event().wait()
