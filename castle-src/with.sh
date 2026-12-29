#!/bin/bash
# runs a test together with the little servers it needs, and ends them with it: with.sh command...
cd /home/claude/world; K=(); python3 - <<'P' || { (cd out && exec python3 -m http.server 8794 >/tmp/w/http.log 2>&1) & K+=($!); }
import socket,sys; s=socket.socket(); s.settimeout(.5); sys.exit(0 if s.connect_ex(('127.0.0.1',8794))==0 else 1)
P
if [ -n "$BROKER" ]; then python3 -c "
import socket,sys; s=socket.socket(); s.settimeout(.5); sys.exit(0 if s.connect_ex(('127.0.0.1',9000))==0 else 1)" || { (cd /home/claude/g3d && exec node broker.cjs >/tmp/w/broker.log 2>&1) & K+=($!); }; fi
sleep 0.7; "$@"; r=$?; for k in "${K[@]}"; do kill $k 2>/dev/null; done; exit $r
