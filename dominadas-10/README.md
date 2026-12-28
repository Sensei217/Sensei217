# 10 dominadas al día · 20 s

Video de la serie "Retos de 30 días". Misma base que `../bulgaras-100`, con acabado de dibujo animado y explicación por niveles.

- `npm install && ./hacer.sh` crea el video y la portada en `salida/`. `./hacer.sh audio` rehace solo el sonido.
- `src/laminas.js`: hoja de seguimiento (30 casillas y ruta de 4 niveles), lámina de la espalda y silueta del T-Rex.
- `src/post.js`: contorno de tinta calculado con la profundidad, y grano.
- `src/personaje.js`: poses `dominada` y `trexPose`; músculos de espalda, bíceps y antebrazo (`uDor`, `uBic`, `uAnt`).
- `PLAN = [4,4,2,2,2,2, 2,2,1,2,2,2,1, 4,3,3,11/3]` (tiempos de la canción; 41,67 = 20 s).

La canción no está en el repositorio (derechos sin confirmar): copia `recursos/cancion.mp3` desde el kit antes de renderizar.
