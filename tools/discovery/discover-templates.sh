#!/bin/bash
# Agent 2 (2-discover-templates-agent.md) steps 1-4, as one script.
CONFIG_PATH=/backups/badvision/scoutguide/repo/catalog/.catalog-config.json
CATALOG_FOLDER=$(jq -r '.catalogFolder' "$CONFIG_PATH")
LOG_FILE="${CATALOG_FOLDER}/catalog.log"
log() { echo "$(date '+%Y-%m-%d %H:%M:%S') | $1 | $2" >> "$LOG_FILE"; }
log "INFO" "Agent 2 Started - Discover templates"
FINGERPRINTS_PATH=$(jq -r '.fingerprintsPath' "$CONFIG_PATH")
TEMPLATES_DIR=$(jq -r '.templatesDir' "$CONFIG_PATH")
SCOPED="${CATALOG_FOLDER}/.template-catalog-scoped.json"
PLUGIN_ROOT=$(jq -r '.pluginRoot' "$CONFIG_PATH")
FP_COUNT=$(node "${PLUGIN_ROOT}/skills/excat-catalog-pages/scripts/consolidate-fingerprints.js" "$CATALOG_FOLDER") || { log "ERROR" "Agent 2 - consolidate-fingerprints.js failed"; echo "fingerprints failed"; exit 1; }
log "INFO" "Agent 2 - Listed $FP_COUNT analyzed pages"
node "${PLUGIN_ROOT}/skills/excat-catalog-pages/scripts/catalog-block-signatures.js" "$CATALOG_FOLDER" || { log "ERROR" "Agent 2 - template keys not written"; echo "signatures failed"; exit 1; }
( cd "${PLUGIN_ROOT}/tools/excatops-mcp/clustering" && python3 -m cluster.template_pages --config "${CONFIG_PATH}" ) || { log "ERROR" "Agent 2 - Template discovery failed"; echo "discovery failed"; exit 1; }
[ -f "$SCOPED" ] || { log "ERROR" "Agent 2 - .template-catalog-scoped.json not created"; echo "no scoped"; exit 1; }
TEMPLATE_COUNT=$(jq '.templates | length' "$SCOPED")
SINGLETON_COUNT=$(jq '.singleton_count // 0' "${TEMPLATES_DIR}/pages.templates.summary.json" 2>/dev/null || echo 0)
log "INFO" "Agent 2 - Discovered $TEMPLATE_COUNT templates from $FP_COUNT pages"
echo "templates=$TEMPLATE_COUNT pages=$FP_COUNT singletons=$SINGLETON_COUNT"
