// SPDX-License-Identifier: MIT
// Ghost Academy: apps de Kali para GhostLinux Lab (no forman parte de unkernel).
import { tool } from "./_tool.ts";

export default tool({
	"id": "hashes",
	"title": "Hashes",
	"desc": "Identificar y calcular hashes (hashid, md5sum, sha256sum)",
	"icon": "#",
	"colors": [
	 "#64748b",
	 "#0f172a"
	],
	"intro": [
	 "Reconoce de que tipo es un hash y calculalos tu mismo.",
	 "$ hashid '5f4dcc3b5aa765d61d8327deb882cf99'",
	 "$ echo -n 'password' | md5sum",
	 "$ echo -n 'password' | sha256sum",
	 "$ python3 -c \"import hashlib;print(hashlib.sha1(b'password').hexdigest())\""
	]
});
