# 2 minutos de plancha al día · 25 s

Video de la serie "Retos de 30 días" con la habitación y el personaje en 3D (three.js).

- `npm install && ./hacer.sh` crea el video y la portada en `salida/`. `./hacer.sh audio` rehace solo el sonido.
- `./hoja.sh nombre 0 95 238` saca esos fotogramas en una hoja para revisar (`prueba/_nombre.png`).
- `src/cuarto.js`: habitación 3D reutilizable, `actualizar(w)` va de 0 (noche) a 1 (amanecer).
- `src/personaje.js`: personaje 3D y sus poses (`plancha`, `pie`, `cama`).
- `src/main.js`: escenas, cámara, textos, portada. El usuario de TikTok se escribe en `CUENTA`.
- `cues.py` y `mezcla.py`: efectos (en tiempos musicales de 0,48 s) y mezcla.

Estructura: `PLAN = [4,4,2,2,2,2, 2,2,2,2,2,2,1,3,1,2,1, 4,4,8]`, 52 tiempos. La canción repite los tiempos 16 a 24 para llegar a 25 s; los drops caen en 7,7 s y 19,2 s.

La canción no está en el repositorio (derechos sin confirmar): copia `recursos/cancion.mp3` desde el kit antes de renderizar.
