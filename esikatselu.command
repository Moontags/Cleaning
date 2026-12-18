#!/bin/zsh
# Käynnistää Siivousoteen kehityspalvelimen esikatselua varten (http://localhost:3005).
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
[ -s "$HOME/.nvm/nvm.sh" ] && source "$HOME/.nvm/nvm.sh"
if command -v pnpm >/dev/null; then pnpm dev -p 3005; else npx -y pnpm@10.20.0 dev -p 3005; fi
