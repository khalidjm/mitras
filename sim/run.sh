#!/bin/sh
# Balance check: runs a greedy bot through the game core headless. Usage: sim/run.sh [cities]
cd "$(dirname "$0")"
awk '/<script id="core">/{f=1;next} f&&/<\/script>/{exit} f' ../index.html > /tmp/mitras-core.js
echo "const MAXC=${1:-10};" > /tmp/mitras-cfg.js
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc /tmp/mitras-cfg.js /tmp/mitras-core.js bot.js
