#!/bin/bash
# Junta el código en app.js. Necesita: npm install
set -e; cd "$(dirname "$0")"; npx esbuild src/main.js --bundle --loader:.jpg=dataurl --format=iife --outfile=app.js --log-level=warning
