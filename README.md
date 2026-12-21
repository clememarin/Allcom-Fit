# AllcomFit

App de fitness competitiva: lagartijas, abdominales y plancha contadas por la cámara con un sensor de pose (MoveNet). Clasificatorias contra rivales con personalidad, de Bronce a Olímpico, torneos, cartas con media y mucha personalización.

**Jugar:** https://clememarin.github.io/allcom-fit/

## Instalar en el teléfono

- **Android (Chrome):** abre el enlace, menú ⋮ > «Instalar app» o «Añadir a pantalla de inicio».
- **iPhone (Safari):** abre el enlace, botón Compartir > «Añadir a pantalla de inicio».

Funciona sin conexión después de abrirla una vez. El progreso se guarda en el teléfono; usa el código de copia de seguridad (Ajustes) para pasarlo a otro dispositivo.

## Sensores

- **Cámara en vivo:** MediaPipe Pose Landmarker (Google, Apache-2.0), 33 puntos del cuerpo en 3D. Cuenta de frente o de lado, con umbrales que se adaptan a cada persona.
- **Sensor de movimiento:** el acelerómetro del teléfono (en la espalda para flexiones y plancha, en el pecho para abdominales). No necesita cámara.
- **Vídeo:** analiza un vídeo grabado fotograma a fotograma.

Archivos del sensor en `mp/`: `@mediapipe/tasks-vision` 0.10.35 y los modelos `pose_landmarker_full` y `pose_landmarker_lite`.
