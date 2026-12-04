#!/usr/bin/env bash
# Construye kali.erofs (Kali rolling arm64) para unkernel. Ejecutar en WSL (Kali/Debian) con sudo.
# Uso: bash build_kali.sh [paquetes-extra]
set -euo pipefail

W="${W:-$HOME/kali-build}"
ROOT="$W/root"
UK="${UK:-$HOME/unkernel/guest}"           # clon de pithings/unkernel (solo se leen sus ficheros)
DEB="$UK/distro/debian/rootfs"
OUT="${OUT:-$W/kali.erofs}"
MIRROR="${MIRROR:-http://http.kali.org/kali}"

BASE="sudo,procps,less,vim-tiny,iproute2,curl,wget,ca-certificates,unzip,xz-utils,zstd,htop,tmux,libatomic1,sysv-rc,dbus-daemon,kali-archive-keyring,bash-completion,net-tools,iputils-ping"
# Herramientas de Kali (no pesadas, sin interfaz gráfica)
TOOLS="${TOOLS:-nmap netcat-traditional hydra sqlmap gobuster nikto whois dnsutils python3 hashid ncat tcpdump openssh-client dirb ffuf nano file binutils xxd john tree jq sqlite3 zip man-db manpages socat lsof strace ltrace git bc ncdu fcrackzip crunch 7zip steghide libimage-exiftool-perl hexedit dos2unix telnet}"

sudo mkdir -p "$W"
if [ ! -f "$ROOT/.stage2" ]; then
  echo "== debootstrap (foreign) =="
  sudo rm -rf "$ROOT"
  sudo debootstrap --arch=arm64 --foreign --variant=minbase --include="$BASE" \
    --keyring=/usr/share/keyrings/kali-archive-keyring.gpg kali-rolling "$ROOT" "$MIRROR"
  echo "== debootstrap second stage (qemu) =="
  sudo chroot "$ROOT" /debootstrap/debootstrap --second-stage
  sudo touch "$ROOT/.stage2"
fi

# Dentro del chroot: no arrancar servicios, sin recomendados, sin systemd
sudo install -d "$ROOT/etc/apt/preferences.d" "$ROOT/etc/apt/apt.conf.d"
sudo install -m644 "$DEB/etc/apt/preferences.d/kw-init" "$ROOT/etc/apt/preferences.d/kw-init"
printf 'APT::Install-Recommends "false";\nAcquire::PDiffs "false";\nDpkg::Use-Pty "false";\n' | sudo tee "$ROOT/etc/apt/apt.conf.d/90kw" >/dev/null
printf '#!/bin/sh\nexit 101\n' | sudo tee "$ROOT/usr/sbin/policy-rc.d" >/dev/null; sudo chmod 755 "$ROOT/usr/sbin/policy-rc.d"
echo "deb $MIRROR kali-rolling main contrib non-free non-free-firmware" | sudo tee "$ROOT/etc/apt/sources.list" >/dev/null

echo "== apt update + herramientas =="
sudo chroot "$ROOT" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get update -qq
sudo chroot "$ROOT" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends $TOOLS ${1:-}
sudo chroot "$ROOT" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get purge -y -qq libc-gconv-modules-extra locales 2>/dev/null || true
sudo chroot "$ROOT" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get autoremove -y -qq --purge || true
sudo chroot "$ROOT" /usr/bin/env DEBIAN_FRONTEND=noninteractive apt-get clean
sudo rm -rf "$ROOT"/usr/share/locale "$ROOT"/usr/share/i18n
sudo rm -f "$ROOT/usr/sbin/policy-rc.d"
sudo rm -rf "$ROOT"/var/lib/apt/lists/* "$ROOT"/var/cache/apt/*.bin "$ROOT"/var/log/*.log "$ROOT"/var/log/apt "$ROOT"/debootstrap "$ROOT"/usr/share/doc "$ROOT"/usr/share/man "$ROOT"/usr/share/info
sudo rm -f "$ROOT/usr/bin/qemu-aarch64-static"
sudo mkdir -p "$ROOT/usr/share/doc"

echo "== capa unkernel =="
sudo rm -f "$ROOT/usr/sbin/init"   # permite repetir la capa sobre un ROOT ya construido
# Se reutilizan helpers del repo de unkernel (install_tree, install_user)
guest="$UK"
. "$UK/lib/stage.sh"
sudo bash -c "guest='$UK'; . '$UK/lib/stage.sh'; umask 022
  [ -L '$ROOT/sbin' ] && [ ! -e '$ROOT/usr/sbin/init' ] && [ ! -L '$ROOT/usr/sbin/init' ] || { echo 'esperaba /sbin -> usr/sbin y sin /usr/sbin/init'; exit 1; }
  install_tree '$DEB' '$ROOT'
  chmod 440 '$ROOT/etc/sudoers.d/kw-user'
  mkdir -p '$ROOT/data' '$ROOT/run' '$ROOT/tmp' '$ROOT/proc' '$ROOT/sys' '$ROOT/dev'
  echo kali > '$ROOT/usr/lib/kw-distro'
  echo \"kali-\$(date +%Y%m%d)\" > '$ROOT/usr/lib/kw-image'
  echo kali > '$ROOT/etc/hostname'
  printf '127.0.0.1\tlocalhost\n127.0.1.1\tkali\n::1\tlocalhost ip6-localhost ip6-loopback\n' > '$ROOT/etc/hosts'
  grep -q '^input:' '$ROOT/etc/group' || { echo 'input:x:101:' >> '$ROOT/etc/group'; echo 'input:!::' >> '$ROOT/etc/gshadow'; }
  printf '\n# unkernel: perfiles kw tambien en shells interactivos que no son de login\n[ -r /usr/lib/kw/shrc ] && . /usr/lib/kw/shrc\n' >> '$ROOT/etc/bash.bashrc'
  install_user '$ROOT' /bin/bash sudo audio video input users
  install_readme '$ROOT' debian NAME=Kali USERLAND='glibc, GNU coreutils, bash' PKG='apt install' MIRROR=\"Kali's\" AUTO=KW_AUTO_APT DISTRO=debian REPO=https://github.com/pithings/unkernel
  chown -R 1000:1000 '$ROOT/home/user'
"
# kw-apt (command-not-found) necesita /usr/lib/kw-commands: vacio si no existe
[ -e "$ROOT/usr/lib/kw-commands" ] || sudo touch "$ROOT/usr/lib/kw-commands"

echo "== EROFS =="
sudo rm -f "$OUT"
sudo mkfs.erofs -L kwroot -zzstd,level=${ZSTD_LEVEL:-19} -C131072 -Efragments -T0 "$OUT" "$ROOT"
sudo chown "$(id -u):$(id -g)" "$OUT"
ls -l "$OUT"
sudo du -sh "$ROOT"
