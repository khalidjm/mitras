#!/bin/sh
# Balance check: runs a greedy bot through the game core headless. Usage: sim/run.sh [cities]
cd "$(dirname "$0")"
echo "const MAXC=${1:-10};" > /tmp/mitras-cfg.js
/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc /tmp/mitras-cfg.js ../js/core.js bot.js
