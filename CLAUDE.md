# B2 Reels — contexto para Claude Code

Responde al dueño (Andrés, GitHub `AndresFip`) **en español, directo y conciso**. Usa Linux (Omarchy): comandos para Linux.

## Qué es

Web app personal de estudio de inglés para Andrés (nivel **B2 → C1**, estudiante de Ingeniería de Sistemas en Bogotá). Su profesor prioriza **collocations, phrasal verbs, idioms y adjetivos avanzados**, y la app se centra en eso (más reporting verbs, OSASCOMP, compound adjectives, binomials y slang).

- Diseñada para **celular (iPhone 15)** e instalada como **PWA** (Safari → Compartir → Agregar a pantalla de inicio).
- Producción: Vercel, proyecto conectado a este repo, Framework Preset **"Other"** (estático, sin build), **Root Directory vacío**. Cada push a `main` despliega solo.
- La app vieja (`AndresFip/english-app`, React + Supabase, `english-app-navy-xi.vercel.app`) es otro repo: **no tocarla**.

## Arquitectura

| Archivo | Rol |
|---|---|
| `index.html` | **Toda la app**: HTML + `<style>` + un `<script>` con JS vanilla dentro de un bloque `{ … }`. Sin framework, bundler ni build. |
| `sw.js` | Service worker. Caché `b2reels-vN`, estrategia **network-first** con fallback a caché (offline). Borra cachés viejas en `activate`. |
| `manifest.json` | PWA instalable (`display: standalone`, color `#2340ff`). |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Íconos: cabeza del lobo sobre azul `#2340ff` (el de 512 es `maskable`, con margen de seguridad; el de 180 para iOS lleva la cara más grande). **iOS usa `apple-touch-icon` también como ícono de las notificaciones** (ignora el `icon` del push) y solo lo toma al agregar la app a la pantalla de inicio. |

| `api/push.js` | Función de Vercel. `POST /api/push` guarda la suscripción push y el progreso (`goal_day`, `streak`) en Supabase, o la borra con `off`. |
| `api/cron.js` | Función de Vercel que corre el cron diario y manda el recordatorio a quien no haya cumplido la meta hoy (hora de Bogotá). Protegida con `CRON_SECRET`. |
| `api/_db.js` | Helper REST de Supabase (los archivos con `_` no se publican como endpoint). |
| `vercel.json` | Cron `0 0 * * *` (00:00 UTC = **7 p. m. Bogotá**). En el plan Hobby puede llegar en cualquier momento de esa hora. |
| `package.json` | Solo para la dependencia `web-push` de las funciones. **El frontend sigue sin build.** |

Única dependencia externa del frontend: fuente **Archivo** (Google Fonts, pesos 500/700/800/900).

### Notificaciones (Web Push)

- Supabase (proyecto **"B2 Reels"**, ref `pcutvqhlvtjzrravujak`; el SQL está en `sql/`): tabla `public.b2_push` (`id uuid pk`, `subscription jsonb`, `goal_day date`, `streak int`, `updated_at`), con **RLS activado y sin políticas**. Solo el servidor accede, con la llave secreta.
- Variables de entorno en Vercel: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `CRON_SECRET`. **Nunca** al repo. La llave pública VAPID también está en `index.html` (`VAPID`); si se regeneran las llaves, actualizar las dos y los dispositivos tienen que volver a activar los recordatorios.
- Frontend: tarjeta "Daily reminder" en Profile (`rmCard()`, `pOn()`, `pOff()`). `pSync()` avisa al servidor al cumplir la meta (`addXP`) y refresca la suscripción al abrir la app. Estado en `localStorage` **`b2reels.push`** = `{id: uuid del dispositivo, on}`, separado de `S`.
- `sw.js` maneja `push` (muestra la notificación) y `notificationclick` (abre o enfoca la app).
- En iPhone solo funciona con la PWA instalada en la pantalla de inicio (iOS 16.4+). El permiso se pide desde un toque.
- Probar el cron a mano: `curl -H "Authorization: Bearer $CRON_SECRET" https://b2-reels.vercel.app/api/cron`.

**Idioma de la interfaz: todo en inglés.** Solo las traducciones de cada expresión (campo `es`) van en español. (El prompt del tutor pide a Claude explicar errores en español, eso es intencional.)

## Contenido

Arrays al inicio del `<script>` (sección `/* ---------- content ---------- */`):

| Array | Tipo (`t`) | Formato de cada entrada |
|---|---|---|
| `PV` | `pv` Phrasal verb | `[w, es, ex]` |
| `ADJ` | `adj` B2 adjective | `[a1, w, es, ex, pv, pves]` — `a1` adjetivo básico (A1), `w` adjetivo B2, `pv`/`pves` phrasal verb usado en el ejemplo y su traducción |
| `REP` | `rep` Reporting verb | `[w, es, pat, cats, dir, rep]` — `pat` patrón visible (`"+ -ing / that"`), `cats` claves de `CAT` separadas por espacio (`ing to sbto that prep if`), `dir` frase en estilo directo, `rep` frase en reported speech con el verbo conjugado entre `*asteriscos*` |
| `OS` | `os` OSASCOMP | `[[[adj, código], …], noun, es, ex]` — códigos de `OSN`: `O S A Sh C Or M P` (Opinion, Size, Age, Shape, Color, Origin, Material, Purpose), **en el orden correcto** |
| `ID` | `id` Idiom | `[w, es, ex]` (los que empiezan por `as … as …` se animan distinto) |
| `CO` | `co` Collocation | `[w, es, ex, distractores]` — distractores = 2 palabras incorrectas para la **primera** palabra de `w` (juego Collocation Clash) |
| `SL` | `sl` Slang | `[w, es, ex]` |
| `CMP` | `cmp` Compound adjective | `[w, es, ex]` — `w` con guion (`easy-going`) |
| `BIN` | `bin` Binomial | `[w, es, ex]` — `w` = `"x and y"` / `"x or y"` (orden fijo) |

Campos comunes: `w` = la expresión, `es` = traducción al español, `ex` = frase de ejemplo en inglés.

Tablas auxiliares: `OSN` (códigos OSASCOMP), `HINT` (significado de cada partícula), `PS` (partículas usadas como opciones), `ANIM` (partícula → animación, p. ej. `into→in`), `CAT` (patrones de reporting verbs).

### Normalización en `ALL`

Cada array se recorre con `add()` y se convierte en un objeto en `ALL` con:

- `t` tipo, `w`, `es`, `ex`, `i` (índice en `ALL`, usado en `data-k`/`data-i`/`data-p`)
- `key = t + ':' + w` → **identificador estable** que se guarda en `localStorage` (`saved`, `wk`, `used`, `review`). Cambiar el texto de `w` de una expresión existente rompe sus referencias guardadas.
- Extras por tipo: `pv` → `p` (partícula; si termina en `with`/`of` toma la penúltima), `a` (animación); `adj` → `a1, pv, pves`; `rep` → `pat, cats[], dir, vf` (verbo conjugado), `say`; `os` → `adjs, n`; `co` → `d`.
- `k` = palabras a subrayar en el ejemplo (`exHTML`).

`byT(t)` filtra `ALL` por tipo.

### Agregar expresiones

Añadir la entrada al array correspondiente con el mismo formato. Nada más. Ojo:
- `pv`: la partícula debe aparecer como palabra suelta en `ex` (Particle Rush y el quiz la reemplazan por `____`) y estar en `PS`/`HINT`.
- `co`: la primera palabra de `w` es la que se pregunta; dar 2 distractores.
- `rep`: el verbo conjugado entre `*…*` en la última columna; `cats` solo con claves de `CAT`.
- `os`: adjetivos en el orden correcto.
- La pestaña Adjectives muestra `"List (50)"` fijo: actualizarlo si cambia el número de `ADJ`.

### Agregar una categoría nueva

1. Nuevo array + `XX.forEach(... add({t:'xx', w, es, ex, ...}))`.
2. `LBL` (etiqueta del chip del reel).
3. CSS `.c-xx{--rb:…;--rc:…;--ac:…}` (fondo, texto, acento). Revisar contraste de `.ex span.hl` y `.tile.r`.
4. `CATS` (chip en el feed principal).
5. `WT` (entra en el plan semanal: 5 por semana) y `TN` (nombre en Week y en el prompt del tutor).
6. `stage(it)` (animación; por defecto usa `.snap` con dos fichas) y `sub(it)` (línea de pista).
7. `qFor(it)` / `quiz()` si necesita un tipo de pregunta propio (por defecto: "What does it mean?").
8. Juegos: añadir a `GAMES` si aplica (y su reto en `CH`).

## Ilustraciones (`ill.js`)

- `ill.js` (se carga antes del script principal) define `window.ILL = { '<key>': () => svg }`, una escena por expresión con la misma `key` de `ALL` (`'pv:roll out'`). `stage(it)` muestra la ilustración si existe y, si no, la animación de siempre. Es la única excepción a "todo en un `index.html`": 304 SVG lo harían inmanejable.
- Dibujadas en código, sin imágenes externas. Tarjeta clara de 320×240 (`card(fondo, ...partes)`), contorno oscuro de 3 px (clase `o`), paleta de la app. El protagonista es una versión chibi del lobo: `wolf(x, y, escala, {m: ánimo, la/ra: manos, f: espejo, acc: 'tie hat pack phones glasses cap', hold, sweat})`. Personas: `person(...)` con `sk/sh/hr/hs`. Hay utilería reutilizable (laptop, monitor, phone, bubble, think, bulb, cal, car, house, tree, server…) y fondos (`bgIn`, `bgOut`, `bgOffice`, `bgNight`, `bgDesert`).
- Animaciones: clases `a-*` en grupos `A(clase, estilo, ...)`. **Nunca** pongas `transform` de SVG en el mismo elemento que una clase `a-*` (la animación CSS lo reemplaza): envuélvelo con `g(...)`. Se pausan fuera de pantalla (`.reel:not(.vis) .st *`) y se apagan con reduced motion.
- En celular la ilustración se ajusta al alto que deja el texto (`container-type:size` en `.st` + `cqh`).
- Para revisar una tanda, renderiza una hoja con todas las escenas (`ILL[k]()` en una cuadrícula) y toma una captura con Brave headless.

## Voz (audios pregenerados)

- **Todo lo que la app dice está pregrabado** en `au/<hash>.mp3` (mono, 48 kbps): cada `w`, cada `ex` y el `dir` de los reporting verbs (683 clips, ~10 MB). `<hash>` = FNV-1a de 32 bits del texto en hex (`auName()` en `index.html` = `fnv1a()` en `tools/tts.py`, sobre unidades UTF-16).
- Generados con **Kokoro** (modelo abierto, licencia Apache 2.0: se puede vender), voz `af_heart`; las frases en estilo directo de `REP` con `am_michael` (otra persona hablando). Se instaló fuera del repo en `~/.local/share/b2reels-tts` (ver el docstring de `tools/tts.py`).
- **Al agregar o cambiar expresiones hay que generar sus audios**: `~/.local/share/b2reels-tts/.venv/bin/python tools/tts.py` (solo crea los que faltan; `--prune` borra los que ya no se usan) y hacer commit de `au/`. Si falta un clip, la app usa la voz del navegador como respaldo (en Linux sin `speech-dispatcher` no hay voces: muestra "No voices installed on this device").
- `play(parts, rate, done)` descarga los clips con `fetch` como blob (evita las peticiones Range de Safari, así el service worker puede guardarlos) y los reproduce en un solo `Audio` (`AU`), desbloqueado en el primer toque (`unlockV`, clip WAV silencioso). 0.7× = `playbackRate`. Karaoke: la palabra resaltada sale de `currentTime/duration` × largo del texto.
- `sw.js`: `/au/*` es cache-first en la caché **`b2reels-au`**, que no se borra al subir la versión (los nombres son hashes, nunca cambian).

## Funcionalidades (pestañas de `nav`)

- **Reels** (`#v-feed`): feed vertical con `scroll-snap`, chips de categoría (`CATS`: This week, B2 core, All, y una por tipo). `makeFeed()` carga en lotes de 12 con `IntersectionObserver`; cada **4 reels** inserta un **quick check** sobre esos 4 (`quiz(pool, recent)`), cada 13 una **mystery box** (10–50 XP). Botones: escuchar, escuchar a 0.7×, guardar (corazón), practicar con Claude. **Voz** con audios pregenerados (ver **Voz**) y **karaoke** (resalta palabra por palabra). "Auto voice" lee cada reel al aparecer. Ver un reel da 2 XP. Teclado: ↑/↓ y espacio.
- **Week** (`#v-week`): cada **lunes** (`weekId()` = fecha del lunes) `ensureWeek()` elige **5 expresiones por tipo de `WT`** sin repetir (registro en `S.used`; cuando un tipo se agota, se reinicia ese tipo). Segmentos: My week (lista con check de "learned"), Reels, Practice (10 rondas) y **Sunday quiz**: se abre el **domingo** (o queda pendiente si no se hizo); una pregunta por expresión; lo fallado vuelve como **"Review"** la semana siguiente (`S.review` → `wk[id].rev`).
- **Adjectives** y **Reporting** (`topic()`): cada una con segmentos **Reels**, juego (Upgrade Rush / Pattern Pro), **Match** y **List**.
- **Games** (`GAMES`): Mixed Match, Particle Rush, Collocation Clash, Upgrade Rush, Pattern Pro, OSASCOMP, Word Pairs, Idiom Rush. Motor común `mc()` (por tiempo `secs` o por rondas `rounds`); Match y OSASCOMP tienen lógica propia. **Todos los juegos (también los de Adjectives y Reporting) preguntan solo expresiones de la semana actual (+ Review) y de todas las semanas anteriores**, para repasar: `wkT(...tipos)` las filtra, `deck()` alterna una de esta semana y una de las anteriores, sin repetir seguidas (`take()` saca n distintas), y `wrong()` arma las opciones incorrectas con esas mismas.
- **Mascota (lobo)**: SVG propio dibujado en código (`wolfSVG(mood)`, sección `mascot (wolf) + streak`), inspirado en una imagen de referencia de Andrés; no usar imágenes externas. Ánimos: `happy` (meta cumplida o usuario nuevo), `worry` (racha viva pero hoy falta), `sleep` (sin racha), `party` (celebración). Animaciones CSS (`.w-tail`, `.w-head`, `.w-eyes`…). `wMood()`/`wSay()` deciden ánimo y frase. Al cumplir la meta diaria, `celebrate()` muestra el overlay `#celeb` con la racha y la semana (`weekDots()`, derivada de `goalDay` + `streak` con `doneDays()`, sin estado extra). Tocar el lobo lo hace saltar; tocar la racha del header abre Profile.
- **Profile** (`mRender()`): tarjeta del lobo con la racha y calendario semanal, 3 **retos diarios** de `CH` (elegidos por hash del día, +30 XP al reclamar), racha, meta diaria (`GOAL = 60` XP), stats y **expresiones guardadas**.
- **Tutorial de bienvenida** (`#tour`, `TOUR`, `tourOpen()`): 8 pasos con el ícono de cada pestaña. Sale solo la primera vez en cada dispositivo (`localStorage` **`b2reels.tour`**, fuera de `S`); en Profile, "Show the app tour again" lo repite.
- **"Practice with Claude"** (botón del header y de cada reel): arma un prompt **genérico, sin datos personales** (`TBASE`) + `weekText()` con los temas de la semana, sus expresiones, los fallos del quiz de la semana anterior (`WEEK.rev`, con el área más débil), los de esta semana (`S.review`) y las conocidas + modo de `TMODES`: Writing, Conversation, Speaking, Oral quiz, Explain, Check homework; o "use" para una sola expresión), lo **copia** y abre `https://claude.ai/new?q=…`. **No usa la API de Anthropic, a propósito** (así Andrés no paga aparte). No agregar llamadas a la API.

Gamificación: `addXP()` suma XP total y del día; al llegar a `GOAL` sube la racha. Nivel = `floor(sqrt(xp/50)) + 1`.

## Estado (`localStorage`)

Objeto global `S`, guardado con `save()` en la clave **`b2reels.v2`** (migra desde `b2reels.v1` si existe).

| Campo | Qué es |
|---|---|
| `xp` | XP total |
| `streak` | días de racha (se muestra 0 si `goalDay` no es hoy ni ayer: `streakNow()`) |
| `goalDay` | último día (`YYYY-MM-DD`) en que se cumplió la meta diaria |
| `saved` | array de `key` guardadas (corazón) |
| `views` | reels vistos en total |
| `day` | día al que corresponde `t` |
| `t` | contadores **del día** (se reinicia al cambiar de día): `xp, views, quiz, combo, saved, match, part, coll, ord, up, pat, tutor, claimed[]` |
| `wk` | `{ [lunesYYYY-MM-DD]: { keys[], rev[], known[], score } }` — máximo 10 semanas |
| `used` | `key` ya asignadas en semanas anteriores (para no repetir) |
| `review` | `key` falladas en el quiz de esta semana → pasan a `rev` de la próxima |
| `auto` | Auto voice activado |

- **Sincronización entre dispositivos (opcional, con código):** sección `cloud sync` de `index.html` y `api/sync.js`. Tarjeta "Sync between devices" en Profile.
  - Sin email (en el plan gratis Supabase no deja cambiar las plantillas de correo, así que el login por código de email nunca funcionó). "Create a sync code" llama `POST /api/sync`, que crea con la llave secreta un usuario de Supabase Auth **ya confirmado** (no se manda ningún correo): contraseña = el código (12 caracteres de `ABCDEFGHJKLMNPQRSTUVWXYZ23456789`, 60 bits), email = `sync-<sha256(código)[0:32]>@b2-reels.vercel.app` (`syncEmail` igual en `api/sync.js` y en `index.html`).
  - En otro dispositivo se escribe el código ("Link this device") y entra con `grant_type=password`. Se muestra como `XXXX-XXXX-XXXX` (`fmtCode`/`normCode`). Quien tenga el código ve el progreso: hay que mantenerlo privado.
  - Se usa `fetch` directo a `/auth/v1/*` y `/rest/v1/progress`, **sin supabase-js**. La URL y la **publishable key** (pública) están en `SB`/`SBK`.
  - Sesión en `localStorage` **`b2reels.auth`** = `{code, at, rt, exp, email, uid, last}`. `token()` refresca el access token.
  - Tabla `public.progress(user_id pk = auth.uid(), data jsonb = S, updated_at)`, con RLS: cada usuario solo lee, inserta o actualiza su propia fila. El SQL está en `sql/progress.sql`.
  - `cloudSync()`: pull → `mergeS(local, nube)` → aplica en el mismo objeto (mantiene la identidad de `WEEK`) → push. Se dispara 4 s después de cada `save()`, al abrir la app y al entrar o salir de ella.
  - `mergeS` no pierde progreso: máximo en XP y vistas, racha según la meta más reciente, unión de `saved`, `used`, `review` y retos; contadores del mismo día por máximo; si una semana está en los dos lados, gana la lista de la nube, `known` se une y `score` toma el máximo. **Si agregas campos a `S`, decide cómo se combinan en `mergeS`.**
  - Sin login, todo funciona igual que antes, solo en local.
- **Backup manual** en Profile: "Copy backup code" genera `B2R1:` + base64 del JSON de `S` (`bkCopy()`), y "Restore" lo valida, lo escribe en `b2reels.v2` y recarga (`bkRestore()`). En iOS, borrar la PWA de la pantalla de inicio borra su `localStorage`, así que hay que hacer backup antes de reinstalarla. Si cambias el formato de `S`, `bkRestore()` también tiene que migrar códigos viejos.
- **Nunca cambies el formato de `S` (ni las `key`) sin migrar los datos existentes** (seguir el patrón de `b2reels.v1` → `v2`).

## Reglas al hacer cambios

1. **Cada cambio en `index.html` → subir la versión de caché en `sw.js`** (`const C='b2reels-vN'` → `N+1`). Si no, el iPhone sigue mostrando la versión vieja.
2. **Validar la sintaxis del JS antes de commit**:
   ```bash
   sed -n '/^<script>$/,/^<\/script>$/p' index.html | sed '1d;$d' > /tmp/b2.js && node --check /tmp/b2.js
   ```
3. **Mantener el diseño**: fuente Archivo; colores planos por categoría (azul `#2340ff`, coral `#ff5a36`, amarillo `#ffc928`, más los de cada `.c-<tipo>`); objetivos táctiles de **al menos 44 px**; light/dark con `light-dark()`; respetar `prefers-reduced-motion`; **sin frameworks ni build**. Todo sigue en un solo `index.html`.
4. **Commits pequeños, mensajes en inglés, push a `main`**. Vercel publica solo.
5. Después de publicar, **recordarle a Andrés cerrar y abrir la app en el iPhone** (a veces hay que cerrarla dos veces para que el service worker tome la versión nueva).
6. Antes de acciones destructivas (borrar archivos, force push, cambiar config de Vercel), explicar y pedir confirmación.

## Ideas pendientes (no hacer sin que lo pida)

1. **Cuentas con email** (para la academia): si hacen falta, configurar SMTP propio en Supabase (p. ej. Gmail con contraseña de aplicación) y aplicar `sql/email-code-template.html`. Hoy la sincronización usa códigos (ver arriba).
2. **Más contenido B2 y C1** en todas las categorías.

## Trabajo en curso (2026-12-13) — preparar la app para mostrarla a la academia

Plan acordado con Andrés (su profesor quiere usarla para enseñar):

1. **Responsive PC + tablet** (primero). Hoy `.app` está fijo a `max-width:480px`. Objetivo: en tablet/PC usar el espacio (nav lateral, reels más anchos con el dibujo al lado del texto, paneles en varias columnas, el sheet del tutor como modal centrado). En celular no cambia nada.
2. **Ilustraciones SVG propias para las 304 expresiones** (decisión de Andrés: SVG dibujados en código, estilo plano como el lobo, sin imágenes externas ni IA). Se hacen **por tandas, una categoría por commit**, y se muestran en el área `.st` del reel.

Estado:
- [x] 0. Voz pregenerada con Kokoro para no depender de las voces del sistema (en Linux sin speech-dispatcher no sonaba).
- [x] 1. Responsive (media queries ≥768px y ≥1000px horizontal; botones prev/next `.fnav` solo con mouse). Verificado con capturas headless (Brave) en 1440×900, 1180×820, 820×1180 y 393×852.
- [x] 3. Prompt de Claude genérico (sin datos de Andrés), tutorial de primera vez y sincronización con código entre dispositivos (probada en producción con dos navegadores).
- [x] 2. Ilustraciones (304/304): ✅ PV (40) · ✅ ADJ (50, con etiqueta A1 → B2 `upTag`) · ✅ REP (78, la burbuja muestra `it.dir`: `ILL[key](it)`) · ✅ OS (16, con chips de orden `osTag`) · ✅ ID (32) · ✅ CO (24) · ✅ SL (14) · ✅ CMP (24, con etiqueta `hyTag` vía `cardTop`) · ✅ BIN (26)
