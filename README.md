# AllcomFit

App de fitness competitiva: lagartijas, abdominales y plancha contadas por la cámara con un sensor de pose (MoveNet). Clasificatorias contra rivales con personalidad, de Bronce a Olímpico, torneos, cartas con media y mucha personalización.

**Jugar:** https://clememarin.github.io/allcom-fit/

## Instalar en el teléfono

- **Android (Chrome):** abre el enlace, menú ⋮ > «Instalar app» o «Añadir a pantalla de inicio».
- **iPhone (Safari):** abre el enlace, botón Compartir > «Añadir a pantalla de inicio».

Funciona sin conexión después de abrirla una vez. El progreso se guarda en el teléfono; usa el código de copia de seguridad (Ajustes) para pasarlo a otro dispositivo.

## Sensores

- **Cámara en vivo:** MediaPipe Pose Landmarker (Google, Apache-2.0) encuentra tu cuerpo y la app sigue el centro de tus hombros. Una flexión cuenta cuando bajas y vuelves a subir; un abdominal, cuando subes y vuelves a bajar. No mide ángulos ni necesita ver brazos o piernas: basta con la cabeza y los hombros. La escala se calcula con las partes del cuerpo que se ven, y la gravedad del teléfono indica dónde es «arriba» aunque esté de lado. Sentadillas y caminar no cuentan.
- **Sensor de movimiento:** el acelerómetro del teléfono (en la espalda para flexiones y plancha, en el pecho para abdominales). No necesita cámara.
- **Vídeo:** analiza un vídeo grabado fotograma a fotograma.

Archivos del sensor en `mp/`: `@mediapipe/tasks-vision` 0.10.35 y los modelos `pose_landmarker_full` y `pose_landmarker_lite`.
