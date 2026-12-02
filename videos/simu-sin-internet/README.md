# Simu sin internet

Anuncio de 16,9 segundos en 1920 × 1080 a 30 fps. El fantasmita presenta la búsqueda de líneas, el recorrido y la navegación entre dos puntos. El mapa y las pantallas son ilustraciones de la funcionalidad ambientadas en Santa Cruz de la Sierra.

[Descargar el video MP4](https://raw.githubusercontent.com/JorgeLuisTorrezGarcia/PlantillaRemotion/main/videos/simu-sin-internet/render/Simu-sin-internet.mp4)

## Abrir el proyecto

Desde esta carpeta, con Node.js 22 o posterior:

```sh
npm ci
npm run studio
```

Para producir el MP4, ejecutá `npm run render`. Si usás un Chromium instalado en Linux, podés indicar la ruta con `npm run render -- --browser-executable=/usr/bin/chromium`.

## Editar el anuncio

- `src/MainComposition.tsx` contiene el montaje, los titulares, los movimientos de cámara y la mezcla.
- `src/Phone.tsx` dibuja las pantallas del celular y anima el trazado de las rutas.
- `src/Mascot.tsx` controla la mirada, los gestos y el movimiento de la boca a partir de la energía de la voz.
- `src/timing.json` contiene los inicios de cada frase y la duración medida. La composición termina 54 frames después del último parlamento, con el saludo y el texto de cierre.
- `public/simu_plano.glb` es el archivo 3D original. Las vistas con iluminación cálida se incluyen en `public/avatar`. La animación combina esas vistas con expresiones y gestos dibujados.
- `public/voz.wav` y `public/musica.wav` son pistas separadas. El volumen de la música en la composición es 0,105 respecto de la pista musical original.

## Regenerar los recursos

Los recursos necesarios para abrir y renderizar el anuncio están incluidos. Para cambiar el modelo, reemplazá el GLB y ejecutá:

```sh
python -m pip install -r scripts/requirements.txt
npm run avatar
python scripts/face.py
```

El generador de vistas usa Chromium. Definí `CHROMIUM_PATH` si está instalado fuera de `/usr/bin/chromium`. Las zonas de ojos y boca en `face.py` corresponden a la geometría de este personaje.

Para regenerar la locución y la música, descargá el modelo Piper `es_MX-claude-high.onnx` y su configuración `.onnx.json` en la misma carpeta y ejecutá `python scripts/audio.py /ruta/es_MX-claude-high.onnx`. La voz sintetizada es latinoamericana y el guion emplea voseo. La música es un arreglo instrumental creado para el anuncio.

[Modelo de voz y ficha técnica](https://huggingface.co/rhasspy/piper-voices/tree/main/es/es_MX/claude/high)

La tipografía Bricolage Grotesque se distribuye bajo la licencia incluida en `public/fonts/OFL.txt`.
