# 100 sentadillas búlgaras al día · 20 s

Video de la serie "Retos de 30 días" con habitación y personaje en 3D. Misma base que `../plancha-2-minutos` (ver su README).

- `npm install && ./hacer.sh` crea el video y la portada en `salida/`. `./hacer.sh audio` rehace solo el sonido.
- Duración fija de la serie: 20 s, 600 fotogramas, 41,67 tiempos: `PLAN = [4,4,2,2,2,2, 1,2,2,2,1,3,1, 4,3,3,11/3]`.
- Nuevo en `src/personaje.js`: poses `bulgara` y `agacha`. Nuevo en `src/cuarto.js`: banco.
- Cierre: la última escena de `src/main.js` muestra `src/logo.jpg` (imagen de perfil) y el personaje toca el "+".

La canción no está en el repositorio (derechos sin confirmar): copia `recursos/cancion.mp3` desde el kit antes de renderizar.
