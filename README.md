# AllcomFit

App de fitness competitiva: lagartijas, abdominales, plancha y sentadillas contadas por la cámara. Partidas en vivo contra gente real (o bots si no hay nadie), 2v2 con un amigo, torneos en vivo, comunidad con quién está en línea, de Bronce a Olímpico, cartas con media y mucha personalización.

**Jugar:** https://clememarin.github.io/Allcom-Fit/

## Instalar en el teléfono

- **Android (Chrome):** abre el enlace, menú ⋮ > «Instalar app» o «Añadir a pantalla de inicio».
- **iPhone (Safari):** abre el enlace, botón Compartir > «Añadir a pantalla de inicio».

Funciona sin conexión después de abrirla una vez. El progreso se guarda en el teléfono; usa el código de copia de seguridad (Ajustes) para pasarlo a otro dispositivo.

## Cuentas y amigos (sin servidor)

- **Cuentas en el teléfono:** cada persona entra con usuario y contraseña (sin correo). La contraseña se guarda cifrada con PBKDF2. Puede haber varias cuentas en un teléfono.
- **Administrador:** la primera cuenta con contraseña administra las demás: cambiar contraseñas, eliminar cuentas y copiar todas las cuentas a otro teléfono.
- **Amigos:** cada cuenta tiene una tarjeta de amigo que se comparte por enlace; las cuentas del mismo teléfono se agregan directamente.
- **Salas en vivo (2 a 8 jugadores):** todos con la cámara a la vez. Cuando todos tocan «¡Estoy listo!» empieza la cuenta atrás sincronizada, con marcador en directo, reacciones y revancha. Los mensajes viajan cifrados (AES-GCM) por servidores MQTT públicos gratuitos (EMQX, HiveMQ, Mosquitto y Eclipse, todos a la vez).
- **Retos por turnos:** haces una serie verificada y mandas el reto por enlace; tu amigo juega contra tu marca y te devuelve su resultado.
- **Elo y rango:** cada ejercicio tiene su Elo. Clasificatorias, amistosos, torneos, batallas y retos lo cambian y dan puntos de rango. Los torneos dan títulos exclusivos al campeón y al finalista.
- **Extras:** planes de entrenamiento, racha diaria con protector, cofre diario, más logros, foto de perfil, colores de la app y vitrina de logros.

## Jugar con gente real (sin servidor propio)

- **Comunidad:** lista de todos los jugadores, primero los que están en línea, con buscador, perfil público, ranking mundial y bloqueo. Cada cuenta tiene una llave propia (ECDSA P-256) y su presencia va firmada: nadie puede hacerse pasar por otro. Solo se publica nombre, avatar, país y rango (nunca fotos). Se puede ocultar en Ajustes.
- **Partida rápida y clasificatorias:** buscan un rival real de tu Elo. Si no hay nadie buscando, en unos segundos juegas contra un bot.
- **Retos directos:** desde el perfil de alguien en línea le llega la invitación al instante.
- **Grupos 2v2:** armas un dúo con un amigo y juegan batallas o torneos 2v2. Los compañeros ven la cámara del otro (WebRTC directo entre teléfonos; si la red no lo permite, fotos pequeñas por la sala). La cámara nunca se muestra a desconocidos.
- **Torneos en vivo:** al inscribirte se buscan jugadores para tu cuadro; las rondas se juegan a la vez y los lugares vacíos los ocupan bots.
- **Bots realistas:** 160 bots con nombres como en TikTok (todos distintos, algunos sin nombre real), ritmo humano (series con respiros, cansancio) y siempre marcados como bot.
- **Rango más rápido:** más PR por victoria, bonus por racha y «Ascenso rápido» ×1,5 o ×2 cuando tu Elo está por encima de tu rango.
- **Torneos largos y mixtos:** 8, 16 o 32 atletas y de 3 a 5 rondas, cada una con un ejercicio distinto.
- **Tienda ampliada:** potenciadores (Doble PR, Escudo de rango, Doble XP), packs de reacciones para el vivo, más títulos. Las medallas se pueden poner como título.

## Entrenamiento personalizado

- Mapa muscular 2D (frente y espalda): tocas los músculos que quieres trabajar (12 zonas) o eliges un atajo (cuerpo completo, tren superior, core, piernas, lo más apagado).
- Duración recomendada según zonas, ritmo (suave, normal, intenso) y nivel; se puede cambiar de 5 a 60 min.
- 48 ejercicios con animación 2D propia (calentamiento, principales y estiramientos), cada uno con su explicación.
- Durante el entreno la cámara mide el esfuerzo (si te mueves, o si aguantas quieto en las posturas) y cuenta lagartijas, sentadillas y abdominales.
- **Cuerpo encendido:** cada músculo tiene energía y nivel; entrenarlo lo enciende y se va apagando en unos días. Combo por esfuerzo constante y «Relámpagos» sorpresa: 10 s más a fondo dan monedas.

## Sensores

- **Cámara en vivo:** MediaPipe Pose Landmarker (Google, Apache-2.0) encuentra tu cuerpo y la app sigue el centro de tus hombros. Una flexión cuenta cuando bajas y vuelves a subir; un abdominal, cuando subes y vuelves a bajar. No mide ángulos ni necesita ver brazos o piernas: basta con la cabeza y los hombros. La escala se calcula con las partes del cuerpo que se ven, y la gravedad del teléfono indica dónde es «arriba» aunque esté de lado. Sentadillas y caminar no cuentan.
- **Sensor de movimiento:** el acelerómetro del teléfono (en la espalda para flexiones y plancha, en el pecho para abdominales). No necesita cámara.
- **Vídeo:** analiza un vídeo grabado fotograma a fotograma.

Archivos del sensor en `mp/`: `@mediapipe/tasks-vision` 0.10.35 y los modelos `pose_landmarker_full` y `pose_landmarker_lite`.

Fuentes en `fonts/`: Barlow y Barlow Condensed (SIL Open Font License 1.1).
