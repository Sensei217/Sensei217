# 10 lagartijas parado de manos al día · 20 s

Video de la serie "Retos de 30 días". Misma base y estilo que `../dominadas-10`.

- `npm install && ./hacer.sh` crea el video y la portada en `salida/`. `./hacer.sh audio` rehace solo el sonido.
- `src/personaje.js`: poses `manos` (parado de manos) y `enV` (lagartija en V, con o sin pies elevados).
- `src/cuarto.js`: muro de ladrillo, cajón y tomate. `src/laminas.js`: hoja del reto y lámina de hombros (`hombros`).
- La lagartija 300 gira la cámara 180° (ladeo `PI` en `orb`) para que parezca que levanta el piso.

La canción no está en el repositorio (derechos sin confirmar): copia `recursos/cancion.mp3` desde el kit antes de renderizar.
