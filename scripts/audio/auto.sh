#!/usr/bin/env bash
# Generación automática de audios en alemán (LaunchAgent
# com.angelbe.german-index-audio, cada 15 min).
#
# Prioridad (decidido el 2026-11-29): el Mac es primero de english-app. El
# alemán solo genera cuando la generación de inglés ha terminado (su generador
# con --if-changed sale sin decir nada) y no está en marcha; si el inglés vuelve
# a arrancar, el alemán para solo (--yield-to su generate.lock). Antes, del
# 2026-11-18 al 29, el alemán generaba de 8:00 a 24:00 y el inglés de noche.
#
# Se activa con AUDIO_AUTO=1 en .env.local o con el archivo
# scripts/audio/.state/auto-enabled (generación completa pedida aunque aún no
# haya claves de R2: entonces los audios esperan en scripts/audio/.cache y el
# generador se detiene si el disco baja de 3 GB libres).
# Sin cambios en el contenido sale al instante (--if-changed) y si ya hay una
# generación en marcha también (generate.lock).
set -uo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
ENV_FILE="$REPO_DIR/.env.local"
MARK="$REPO_DIR/scripts/audio/.state/auto-enabled"

envval() { [ -f "$ENV_FILE" ] && grep -E "^\s*$1\s*=" "$ENV_FILE" | tail -1 | sed 's/.*=[[:space:]]*//'; }

if [ "$(envval AUDIO_AUTO)" != "1" ] && [ ! -f "$MARK" ]; then exit 0; fi

EN_DIR="$HOME/Projects/english-app"
EN_LOCK="$EN_DIR/scripts/audio/.state/generate.lock"
if [ -f "$EN_DIR/scripts/audio/generate.mjs" ]; then
    # Inglés generando ahora → esperar a la próxima pasada
    [ -f "$EN_LOCK" ] && kill -0 "$(cat "$EN_LOCK")" 2>/dev/null && exit 0
    # ¿Al inglés le queda trabajo? Si ya terminó, su generador no imprime nada.
    EN_PHASE="$(grep -E '^\s*AUDIO_PHASE\s*=' "$EN_DIR/.env.local" 2>/dev/null | tail -1 | sed 's/.*=[[:space:]]*//')"
    PENDING="$(cd "$EN_DIR" && node scripts/audio/generate.mjs --if-changed --dry-run --phase "${EN_PHASE:-5}" 2>&1 | head -c 200)"
    [ -n "$PENDING" ] && exit 0
fi

PHASE="$(envval AUDIO_PHASE)"
VERBS="$(envval AUDIO_VERBS)"
MAXC="$(envval AUDIO_MAX_CHARS_PER_RUN)"
ARGS=(--if-changed --yield-to "$EN_LOCK" --phase "${PHASE:-5}")
[ -n "$VERBS" ] && ARGS+=(--verbs "$VERBS")
[ -n "$MAXC" ] && ARGS+=(--max-chars "$MAXC")

cd "$REPO_DIR"
# Cuando el alemán está completo (--if-changed --dry-run no dice nada), se
# rehacen a 64 kbps los audios que se hicieron a 48 (decidido el 2026-12-10).
# Sobrescribe la misma clave en R2; el tope de R2 lo limita igual.
STATE="$REPO_DIR/scripts/audio/.state"
REDO_LIST="$STATE/done-48kbps-de-thorsten-v1.txt"
if [ -f "$REDO_LIST" ] && [ ! -f "$STATE/redo64-de-thorsten-v1-complete" ]; then
    DE_PENDING="$(node scripts/audio/generate.mjs "${ARGS[@]}" --dry-run 2>&1 | head -c 200)"
    if [ -z "$DE_PENDING" ]; then
        ARGS=(--redo "$REDO_LIST" --yield-to "$EN_LOCK" --phase "${PHASE:-5}")
        [ -n "$VERBS" ] && ARGS+=(--verbs "$VERBS")
    fi
fi
exec caffeinate -i nice -n 10 node "$REPO_DIR/scripts/audio/generate.mjs" "${ARGS[@]}" \
    >> "$HOME/Library/Logs/german-index-audio-full.log" 2>&1
