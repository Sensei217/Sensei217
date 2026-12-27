#!/bin/bash
# npm install && ./hacer.sh   -> salida/plancha-2-minutos.mp4 y salida/portada.png
set -e; cd "$(dirname "$0")"; mkdir -p salida; O=salida/plancha-2-minutos.mp4
if [ "$1" != audio ]; then ./construir.sh; node r.js video; node r.js portada; mv portada.png salida/; fi
python3 mezcla.py
G=$(ffmpeg -hide_banner -i a.wav -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print -14-$2}')
ffmpeg -v error -y -i v.mp4 -i a.wav -af "volume=${G}dB,alimiter=limit=0.78:level=0" -c:v copy -c:a aac -b:a 320k -aac_tns 0 -aac_pns 0 -aac_is 0 -t 25 -movflags +faststart $O
ffmpeg -hide_banner -i $O -af ebur128=peak=true -f null - 2>&1 | tail -14 | grep -E "I:|Peak"
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of csv $O
