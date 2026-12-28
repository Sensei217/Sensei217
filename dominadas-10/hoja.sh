#!/bin/bash
# hoja de fotogramas para revisar: ./hoja.sh nombre 10 50 90 ...
cd "$(dirname "$0")"; n=$1; shift; ./construir.sh; rm -f prueba/*.jpg; node r.js foto "$@" | grep -v stall; c=$(( $# < 6 ? $# : 6 )); r=$(( ($#+c-1)/c ))
ffmpeg -v error -y -pattern_type glob -i 'prueba/*.jpg' -vf "scale=${SC:-400}:-2,tile=${c}x$r" -frames:v 1 prueba/_$n.png
