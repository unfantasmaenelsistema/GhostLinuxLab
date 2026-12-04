# Reto 5 - Protocolo por netcat: tres rondas de decodificacion.
import base64, binascii, random, socketserver
FLAG = base64.b64decode("R0xMe2Jhc2U2NF9ub19lc19jaWZyYWRvfQ==").decode()
PALABRAS = ["fantasma", "kernel", "puerto", "sudo", "paquete", "firewall", "token", "socket", "payload", "hash"]

class H(socketserver.StreamRequestHandler):
    def handle(self):
        self.request.settimeout(90)
        rondas = [
            ("base64", lambda w: base64.b64encode(w.encode()).decode()),
            ("hexadecimal", lambda w: binascii.hexlify(w.encode()).decode()),
            ("al reves (invertida)", lambda w: w[::-1]),
        ]
        try:
            self.wfile.write(b"== Servicio de verificacion GhostLab ==\nDecodifica cada mensaje y responde con la palabra original.\n")
            for i, (nombre, f) in enumerate(rondas, 1):
                w = random.choice(PALABRAS)
                self.wfile.write(("Ronda %d/3 (%s): %s\n> " % (i, nombre, f(w))).encode())
                r = self.rfile.readline().decode(errors="ignore").strip()
                if r != w:
                    self.wfile.write(b"Incorrecto. Fin.\n"); return
            self.wfile.write(("Correcto. Bandera: %s\n" % FLAG).encode())
        except Exception:
            pass

class S(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True
S(("127.0.0.1", 9001), H).serve_forever()
