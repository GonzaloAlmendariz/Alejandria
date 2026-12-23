# 25. Arquitectura técnica de Alejandría

Investigación del 22 de diciembre de 2026 (hora de Lima). Es solo una propuesta: no creé repositorios ni toqué los tuyos. Las versiones salen del registro de npm consultado ese día. Los programas de prueba corrieron en un espacio desechable, en Node, y **no en un navegador real**.

**En una frase:** mantener React, TypeScript y Vite, pero abrir la app desde tu propia Mac con un programa muy chico que guarda tu avance en una carpeta tuya, y no confiar tu historial solo al navegador.

## 1. Lo que cambiaría en la propuesta

### Impacto alto

**1. Definir cómo se abre la app cada día.** (Etapa 1, esfuerzo bajo)
- Hoy: el plan pide una web sin servidor, sin dirección abierta y que funcione sin internet. No dice cómo la abres.
- Cambio: un programa local de unas 40 líneas, sin paquetes, que sirve la app en `http://localhost:4387`. Un doble clic lo enciende y abre la app, que se puede agregar al Dock desde Safari. El ícono del Dock solo funciona con el programa encendido; si eso molesta, se configura para que arranque con la Mac.
- Por qué: un archivo HTML suelto no es un sitio con su propio espacio de guardado confiable (inferido, no lo probé), y tener una sesión de Claude Code abierta para estudiar es demasiada fricción.

**2. Guardar el avance en una carpeta tuya, con un archivo por aparato.** (Etapa 1, esfuerzo bajo)
- Hoy: base de datos del navegador más un respaldo que descargas a mano.
- Cambio: el navegador guarda al instante y el programa local copia cada cambio a `avance/mac.json`. Esa carpeta puede estar en iCloud Drive.
- Por qué: un respaldo que depende de acordarse no se hace. Además, Safari no deja que una web escriba sola en una carpeta elegida; el programa local sí puede.

**3. Guardar lo que hiciste, no el resultado.** (Etapa 1, esfuerzo bajo; caro de cambiar después)
- Hoy: el plan no define el modelo de datos del avance.
- Cambio: una lista de eventos que solo crece: "respondió el ejercicio 2 con la semilla 7, bien, sin ayuda". "Dominada" se calcula al abrir.
- Por qué: si cambias la regla de "dominada", se recalcula todo tu historial. Y juntar Mac con iPad es unir dos listas, sin conflictos.

**4. R comprueba la app antes de que tú la veas, y no hace falta instalarlo.** (Etapa 1, esfuerzo bajo)
- Hoy: un script de R por capítulo, aparte, y webR recién en la etapa 7 para correr código en pantalla.
- Cambio: usar webR desde la etapa 1, pero **fuera de la pantalla**, como verificador. Un comando corre R y compara con lo que calcula la app.
- Por qué: lo probé. R 4.6.0 arrancó en menos de un segundo y verificó cinco errores estándar en menos de cinco segundos en total.

**5. Una sola Ciudad, congelada en un archivo.** (Etapa 1, esfuerzo bajo)
- Hoy: el plan usa bases 12, 18, 24 y 36 con efectos normales; la maqueta usa 13, 18, 25 y 32 con efectos uniformes. Dan números distintos.
- Cambio: generar los 900 hogares una vez, guardarlos en `ciudad.json` (37 KB) y que la app y R lean ese archivo.
- Por qué: así no hay que lograr que dos lenguajes sorteen igual, y un texto que dice "0.97 soles" sigue siendo cierto.

### Impacto medio

**6. El iPad se resuelve con Tailscale si quieres usarlo sin internet, o con una página privada de Claude si no.** (Después de la primera versión, esfuerzo medio o bajo)
- Hoy: "se puede agregar después".
- Cambio: no hacer una app nativa. Comparación en la sección 2.4.

**7. No sumar Three.js en la etapa 1.** (Esfuerzo bajo: es trabajo que se ahorra)
- Hoy: Three.js con React Three Fiber para la Ciudad.
- Cambio: llevar la Ciudad de la maqueta, que ya gira y está dibujada en canvas 2D sin librerías. Three.js entra cuando una figura lo necesite, solo en esa ficha.
- Por qué: conserva los planos lisos que te gustaron. Three.js publicó seis versiones con posibles cambios de uso en doce meses. El tema 23 tiene la última palabra sobre las figuras.

**8. Convertir las fórmulas al construir la app, no al abrirla.** (Esfuerzo bajo)
- Cambio: KaTeX deja la fórmula lista en el HTML. Cada parte lleva una etiqueta (`parte=fpc`) que la figura reconoce.
- Límite: en KaTeX esas partes no se pueden enfocar con el teclado. Hay que mantener los botones de símbolos que ya tiene la maqueta.

**9. Quitar "para qué sirve después" de los archivos.** (Esfuerzo bajo)
- Hoy: cada ficha declara qué necesita antes y qué abre después.
- Cambio: escribir solo `requiere`. Lo que abre se calcula al revés.
- Por qué: con dos listas a mano, tarde o temprano se contradicen. El programa también avisa si hay una ficha inexistente o un círculo.

**10. Traer las letras dentro de la app.** (Esfuerzo bajo)
- Hoy: la maqueta las pide a Google Fonts, así que sin internet se verían otras.
- Cambio: incluir Newsreader y Schibsted Grotesk desde Fontsource. Ambas tienen licencia abierta OFL 1.1.

## 2. Hallazgos y evidencia

### 2.1 Lo que Safari hace de verdad con tus datos

| Situación | Qué pasa | Fuente |
|---|---|---|
| Web abierta en una pestaña | Si pasas 7 días usando Safari sin tocar ese sitio, borra lo que guardó. Incluye IndexedDB y los archivos para usarla sin internet. | [WebKit, 2020](https://webkit.org/?p=10218), [MDN](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) |
| Agregada a la pantalla de inicio | Queda exenta de ese borrado. | [WebKit, prevención de rastreo](https://webkit.org/tracking-prevention/) |
| Agregada al Dock | No comparte historial, cookies ni datos con Safari. Pide macOS Sonoma 14 o posterior. | [Apple](https://support.apple.com/en-la/104996) |
| Espacio | Hasta cerca de 60 % del disco por sitio, también como app instalada. | [WebKit, 2023](https://webkit.org/?p=14403) |
| Datos "persistentes" | Safari decide por su cuenta, sin preguntarte. Hay un reporte abierto de que siempre responde que no. | [WebKit](https://webkit.org/?p=14403), [error 271401](https://bugs.webkit.org/show_bug.cgi?id=271401) |
| `localStorage` | 5 MB por sitio. | [MDN](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) |
| Escribir en una carpeta elegida | No existe en Safari. WebKit se opone por seguridad. | [Web features explorer](https://web-platform-dx.github.io/web-features-explorer/features/file-system-access) |

Consecuencias:
- **El espacio no es el problema.** Un evento ocupa 189 bytes. Con 20 al día durante 5 años son 6.6 MB. Pasa el tope de `localStorage`, así que conviene IndexedDB.
- **El problema es perderlo.** Safari ya tuvo un error que [borraba los datos de todos los sitios](https://bugs.webkit.org/show_bug.cgi?id=266559). Se corrigió en enero de 2024, con un reporte posterior de que seguía ocurriendo.
- **Instala antes de estudiar.** Una prueba en iOS 18.6.2 muestra que [los datos de Safari no pasan a la app instalada](https://openpwa.net/lab/behaviour/storage-isolation-and-cookie-copy/). Si empiezas en la pestaña y luego la agregas, parece que perdiste todo.

Inferido, no comprobado: que la exención de 7 días valga igual para una app del Dock servida desde `localhost`. WebKit habla de la pantalla de inicio y no menciona `localhost`. Por eso la copia en carpeta es parte de la base y no un extra.

### 2.2 Pieza por pieza

| Pieza del plan | Veredicto | Versión y licencia | Razón |
|---|---|---|---|
| React, TypeScript, Vite | Se queda | 19.3.1 MIT; 7.1.2 Apache 2.0; 8.4.5 MIT | Ya las conoces. Vite [no revisa los tipos](https://vite.dev/guide/features.md): hay que correr `tsc --noEmit` aparte. |
| Three.js con React Three Fiber | Se posterga | 0.188.0 y 9.8.2, MIT | Con React Three Fiber y Drei la página pesa 306 KB comprimidos, incluido React; Three.js solo, 135 KB. |
| SVG propio | Se queda | | La maqueta lo demuestra. |
| KaTeX | Se queda, al construir | 0.19.1 MIT | Permite [etiquetar partes](https://katex.org/docs/options), si se autoriza solo ese comando. Ahorra 75 KB comprimidos al abrir. |
| Un archivo por ficha | Se queda, más preciso | Markdown con cabecera YAML; Zod 4.6.7 MIT | La cabecera se valida al construir: una ficha sin fuente no pasa. |
| Buscador | Se queda | MiniSearch 7.3.0 MIT | 6 KB comprimidos. Probado con tildes, inglés, símbolos y errores de tipeo. |
| Base de datos del navegador | Se queda, como copia rápida | idb 8.0.4 ISC | 1.3 KB comprimidos, contra 30 KB de Dexie. |
| Azar con semilla | Se queda | código propio | Si viene de una librería, una actualización podría cambiar tus muestras viejas. |
| Script de R | Se adelanta | webR 0.6.1; binarios GPL 3 | Ver 2.3. |
| Uso sin internet | Se agrega en el iPad | vite-plugin-pwa 2.0.0 MIT | En la Mac el programa local ya funciona sin internet. |

Tamaños medidos por mí, con Vite 8.4.5 y compresión gzip. Para una app local pesan poco; importan más los cambios que hay que seguir.

**Ritmo de cambios en doce meses**, contado en el registro de npm: Electron tuvo 6 versiones mayores, Three.js 6 saltos, KaTeX 3, Astro 2, TypeScript 2, Vite 1 y React ninguna. MiniSearch e idb publicaron una versión cada una. Para una sola persona conviene depender de lo que casi no se mueve.

### 2.3 R en el navegador

Comprobado:
- La versión 0.6.0 trae [R 4.6.0](https://opensource.posit.co/blog/2026-06-18_webr-0-6-0/). Los paquetes compilados para versiones anteriores [no son compatibles](https://github.com/r-wasm/webr/blob/main/NEWS.md): cada salto obliga a revisarlos.
- El motor pesa 12 MB comprimido, más unos 24 MB de archivos de R. Es demasiado para abrir una ficha, y razonable detrás de un botón.
- Trae R base y paquetes como `stats` y `splines`. **No trae `survey`, `boot` ni `MASS`**: lo comprobé en la instalación.
- Para poder interrumpir un cálculo pide [dos cabeceras del servidor](https://docs.r-wasm.org/webr/latest/serving.html). Esas cabeceras chocan con los videos de YouTube incrustados (ver abajo), así que el programa local no las envía. webR funciona igual sin ellas, por [otro canal](https://docs.r-wasm.org/webr/latest/communication.html): se pierde el botón de detener.
- La cabecera que activa el canal rápido [también alcanza a lo que se incrusta de otros sitios](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cross-Origin-Embedder-Policy). El plan quiere videos de YouTube dentro de la app. Si un día necesitas las dos cosas, R va en una página aparte.
- En un iPad Pro de 8 GB, una persona midió [entre 250 y 500 MB de memoria disponible](https://www.github.com/r-wasm/webr/issues/346) contra cerca de 1 GB en Mac. Es de fines de 2023.

En noviembre de 2023, R-universe indicaba que [10 483 de 20 040 paquetes de CRAN](https://ropensci.org/blog/2023/11/17/runiverse-wasm/) se podían usar con todas sus dependencias. **No pude confirmar** `survey`, `sampling`, `BalancedSampling`, `estimatr`, `fixest` ni `DeclareDesign`: los dos catálogos están fuera del alcance de mi conexión. Es una prueba de cinco minutos en tu Mac, y conviene hacerla antes de prometer Rao-Scott o el método del cubo en pantalla.

### 2.4 Cómo llegar al iPad

Un iPad necesita `https`. Una dirección local como `http://192.168.1.10` [no cuenta como segura](https://developer.mozilla.org/en-US/docs/Web/Security/Secure_contexts), así que ahí no funciona el modo sin internet.

| Camino | Costo | Sin internet | Dónde queda el contenido | Lo que pesa en contra |
|---|---|---|---|---|
| **Tailscale Serve** | [0 USD](https://tailscale.com/docs/reference/faq/pricing), hasta 6 usuarios | Sí, tras la primera carga (por probar) | En tu Mac | Mac encendida para actualizar y unir avance. Tailscale en ambos aparatos. El nombre de la Mac queda en un [registro público](https://tailscale.com/docs/how-to/set-up-https-certificates.md). |
| **Página privada de Claude** | [Requiere plan de pago](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them.md) para guardar datos | No | En tu cuenta de Claude | No admite modo sin internet. Tope de 100 MB y 25 000 registros. |
| Cloudflare con acceso privado | [0 USD](https://www.cloudflare.com/plans/sase-zero-trust.md), hasta 50 usuarios | Sí, con cuidado | En Cloudflare | Hay un caso documentado en que el modo sin internet [bloqueó el ingreso de todos](https://levandor-docs.pages.dev/projects/levandor-crm/incident-2026-05-10-sw-cf-access-lockout) al vencer la sesión. |
| App nativa con Tauri | [99 USD al año](https://v2.tauri.app/distribute/sign/ios/) | Sí | En el iPad | Gratis, la app [vence a los 7 días](https://developer.apple.com/support/compare-memberships) y hay que reinstalarla. |
| GitHub Pages | | | Público | Publicar en privado exige [GitHub Enterprise Cloud](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site). |

Mi elección es Tailscale: el contenido no sale de tus aparatos y el iPad usa el mismo programa que guarda el avance en la Mac. La página de Claude sirve antes, para probar una ficha con el dedo sin instalar nada: así ya abres la maqueta.

### 2.5 Por qué no otra base

- **Electron, como Prosecnur:** resuelve bien la carpeta en la Mac, pero no llega al iPad. Publica una versión mayor [cada 8 semanas y mantiene solo las tres últimas](https://Electronjs.org/docs/latest/tutorial/electron-timelines).
- **Quarto con quarto-live:** es muy buena para tu libro y tiene [ejercicios con pistas y corrección](https://github.com/r-wasm/quarto-live). Para dos modos por ficha, figuras propias y avance tendrías que escribir casi todo aparte.
- **Astro:** está pensado para sitios de contenido, pero aquí cada ficha es interactiva y tuvo dos versiones mayores en el año. No compensa salir de lo que conoces.
- **MathJax 4:** lee fórmulas en voz alta, [también en español](https://docs.mathjax.org/en/v4.0/basic/a11y-extensions.html), y se explora con teclado. Su archivo principal pesa cerca de 1 MB sin comprimir. Para una sola persona basta KaTeX con una frase leída por fórmula. Si el tema 24 pide exploración por teclado, es el reemplazo natural.

## 3. Listo para usar

### 3.1 La arquitectura

```text
contenido/ (Markdown, YAML, R)          tú y Claude escriben aquí
      |
      |  construir: valida, convierte fórmulas, arma índice y conexiones
      v
dist/ (HTML, JS, letras)  <---- sirve ---- programa local ----> avance/mac.json
      |                                          ^               avance/ipad.json
      v                                          |
app en el Dock o en el iPad --- guarda al instante en IndexedDB y copia al programa
```

Tres reglas la mantienen simple:
1. El contenido no importa código, y las figuras no contienen texto de estudio.
2. Los cálculos no saben de pantallas: son funciones que reciben números y devuelven números.
3. Borrar los datos del navegador nunca debe perder más que los últimos segundos.

### 3.2 El repositorio

```text
alejandria/
  CLAUDE.md               reglas del proyecto, menos de una página
  abrir.command           doble clic para abrir
  servidor.mjs            sirve la app y guarda el avance
  contenido/
    obras.yaml            libros y cursos, con su licencia
    ciudad.json           los 900 hogares, congelados
    fichas/error-estandar/
      ficha.md            texto y cabecera
      ejercicios.ts       generadores con semilla
      figura.ts           opcional
      oraculo.R           lo que R debe obtener
      oraculo.json        resultado de R, guardado
  src/
    calculo/              azar, muestreo, estadística; sin pantalla
    avance/               eventos, unión, "dominada"
    contenido/            lectura y validación de fichas
    figuras/              piezas comunes: ejes, montaña, Ciudad
    pantallas/            React: portada, capítulo, ficha, índice, laboratorio
  pruebas/
  avance/                 fuera de git
```

La figura se escribe sin React: `montar(elemento, estado)` devuelve `actualizar` y `quitar`. Así el código de la maqueta entra casi sin reescribirse, y cambiar de Canvas a Three.js en una ficha no toca las demás.

### 3.3 Una ficha

Probada: la cabecera valida, la fórmula sale con sus tres partes etiquetadas y con MathML para lectores de pantalla.

```markdown
---
id: error-estandar
termino: Error estándar
en: standard error
sinonimos: [error típico, EE, SE]
simbolos: ["SE(ȳ)"]
capitulo: 1
tipo: completa
requiere: [esperanza, varianza, n-menos-1]
lecturas:
  - { obra: lohr-3, donde: "2.3 a 2.5 y 2.7" }
revision: { estado: borrador, oraculo: true }
---
## La idea
Es cuánto suele alejarse el promedio de tu muestra del promedio de todos.

## Principio
$$\sqrt{\parte{fpc}{\left(1-\frac{n}{N}\right)}\,\frac{\parte{s2}{S^2}}{\parte{n}{n}}}$$
```

`\parte` es una abreviatura propia: `'\\parte': '\\htmlData{parte=#1}{#2}'`. KaTeX debe autorizar solo `\htmlData`. Una ficha con `estado: borrador` se muestra con un aviso.

### 3.4 El avance

```ts
type Evento = { v: 1; id: string; t: string; aparato: string } & (
  | { tipo: 'respuesta'; ficha: string; ejercicio: string;
      semilla: number; bien: boolean; ayuda: boolean }
  | { tipo: 'abrio'; ficha: string }
  | { tipo: 'nota'; ficha: string; texto: string }
  | { tipo: 'anula'; evento: string }      // deshacer sin borrar
);

// Unir aparatos: mismo resultado en cualquier orden y aunque se repita
const unir = (...xs: Evento[][]) =>
  [...new Map(xs.flat().map(e => [e.id, e])).values()]
    .sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
```

Cuatro reglas:
- **El día se cuenta en Lima.** `t` se guarda en hora universal. Las 18:30 y las 23:30 del mismo martes en Lima caen en dos fechas universales distintas; sin esta regla, una ficha quedaría "dominada" en una sola tarde.
- **Cada aparato escribe solo su archivo.** Es lo que evita conflictos al usar [iCloud o Dropbox como transporte](https://tonsky.me/blog/crdt-filesync/).
- **Un `id` de ejercicio no se reutiliza.** Si cambia lo que pregunta, pasa a `ee-1b`.
- **Nunca se acepta un guardado que pierda eventos.** El programa responde con error y conserva el anterior.

### 3.5 Verificación con R

Ciudad de prueba con los parámetros del plan y semilla 20261221. La app simuló 20 000 muestras por diseño y R usó las fórmulas:

| Diseño | R | App | Diferencia |
|---|---|---|---|
| Simple, 25 | 2.029 | 2.042 | 0.63 % |
| Simple, 100 | 0.970 | 0.964 | −0.63 % |
| Simple, 400 | 0.384 | 0.383 | −0.15 % |
| 25 por distrito | 0.587 | 0.585 | −0.35 % |
| 4 manzanas completas | 4.369 | 4.417 | 1.12 % |

También salieron iguales los ejercicios del plan: 5, 1.667 y 6.667 con las casas 2, 4, 6 y 8; 0.943 y 0.373 con S = 10. Con la semilla fija, la prueba da siempre lo mismo. Se puede exigir 3 % en lugar del 5 % del plan.

```r
# oraculo.R: recibe `hogares`, devuelve lo que la app debe mostrar
N <- nrow(hogares); S2 <- var(hogares$gasto)
simple  <- sapply(c(25, 100, 400), function(n) sqrt((1 - n/N) * S2 / n))
s2h     <- tapply(hogares$gasto, hogares$distrito, var)
estrato <- sqrt(sum((225/N)^2 * (1 - 25/225) * s2h / 25))
medias  <- tapply(hogares$gasto, hogares$manzana, mean)
manzana <- sqrt((1 - 4/36) * var(medias) / 4)
```

Que coincidan dos cálculos no prueba que el texto sea correcto. Si Claude escribe la app y el script, puede repetir el mismo error. Por eso `revision` pasa a `comprobada` solo después de contrastar la fórmula con el libro citado.

### 3.6 El programa local

Pasó 18 pruebas. Rechaza pedidos de otros sitios, no deja salir de su carpeta y no acepta guardados que pierdan eventos. Escucha solo dentro de la Mac.

```js
// Sirve la app y guarda el avance en una carpeta. Solo Node, sin paquetes.
import http from 'node:http'; import fs from 'node:fs/promises'; import path from 'node:path';
const PUERTO = 4387, RAIZ = path.resolve('dist'), DATOS = path.resolve(process.env.ALEJANDRIA_DATOS ?? 'avance');
const PROPIO = new Set([`localhost:${PUERTO}`, ...(process.env.ALEJANDRIA_HOST ? [process.env.ALEJANDRIA_HOST] : [])]);
const TIPO = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.wasm':'application/wasm', '.webmanifest':'application/manifest+json' };
const lee = f => fs.readFile(f, 'utf8').then(JSON.parse);
let turno = Promise.resolve();                       // una escritura a la vez
async function guarda(aparato, texto) {
  const d = JSON.parse(texto);
  if (d?.formato !== 'alejandria-avance' || !Array.isArray(d.eventos) || !d.eventos.every(e => typeof e?.id === 'string')) return 422;
  await fs.mkdir(DATOS, { recursive: true });
  const f = path.join(DATOS, `${aparato}.json`);
  const antes = await lee(f).catch(e => { if (e.code === 'ENOENT') return null; throw e; });
  const ids = new Set(d.eventos.map(e => e.id));
  if (antes?.eventos.some(e => !ids.has(e.id))) return 409;  // nunca se guarda algo que pierda eventos
  await fs.writeFile(f + '.tmp', texto); await fs.rename(f + '.tmp', f);
  return 204;
}
http.createServer(async (q, r) => {
  const fin = (c, t = '') => { r.writeHead(c); r.end(t); };
  try {
    if (!PROPIO.has(q.headers.host)) return fin(403);
    r.setHeader('X-Content-Type-Options', 'nosniff');
    const ruta = decodeURIComponent(new URL(q.url, 'http://localhost').pathname);
    const ap = /^\/avance\/([a-z0-9-]{1,30})$/.exec(ruta)?.[1];
    if (q.method === 'PUT' && ap) {
      if (!PROPIO.has((q.headers.origin ?? '').replace(/^https?:\/\//, '')) || q.headers['content-type'] !== 'application/json') return fin(403);
      const trozos = []; let n = 0; for await (const c of q) { if ((n += c.length) > 5e7) return fin(413); trozos.push(c); }
      const t = Buffer.concat(trozos).toString('utf8');
      return fin(await (turno = turno.catch(() => {}).then(() => guarda(ap, t))));
    }
    if (q.method !== 'GET') return fin(405);
    if (ruta === '/avance') {                        // todos los aparatos; la app los une
      const xs = (await fs.readdir(DATOS).catch(() => [])).filter(x => /^[a-z0-9-]+\.json$/.test(x));
      r.setHeader('Content-Type', 'application/json'); return fin(200, JSON.stringify(await Promise.all(xs.map(x => lee(path.join(DATOS, x))))));
    }
    let f = path.resolve(RAIZ, '.' + ruta);
    if (f !== RAIZ && !f.startsWith(RAIZ + path.sep)) return fin(403);
    if (!path.extname(f)) f = path.join(RAIZ, 'index.html');
    const b = await fs.readFile(f); r.setHeader('Content-Type', TIPO[path.extname(f)] ?? 'application/octet-stream'); r.writeHead(200); r.end(b);
  } catch (e) { fin(e?.code === 'ENOENT' ? 404 : 400); }
}).listen(PUERTO, '127.0.0.1', () => console.log(`Alejandría en http://localhost:${PUERTO}`));
```

### 3.7 Etapas

Reemplazan a las etapas 1 y 2 del plan; el resto conserva su orden. Cada una termina en algo que usas.

| Etapa | Qué puedes hacer al terminar | Se da por buena si |
|---|---|---|
| **1. Una ficha, bien puesta** | Abrir error estándar desde el Dock, con la Ciudad de la maqueta, y que tu avance quede en la carpeta | R coincide; borras los datos de Safari y todo vuelve |
| **2. Capítulo 1** | Leer las seis fichas y hacer la prueba de entrada | Ninguna ficha apunta a otra que no existe |
| **3. Consultar** | Buscar "varianza", "variance" o "S²" y saltar entre fichas breves | Encuentra 20 búsquedas tuyas reales |
| **4. iPad** | Estudiar en el sillón y ver el mismo avance | Funciona en modo avión y luego se une sin duplicar |
| **5. R en pantalla** | Cambiar el código de un ejemplo y correrlo | Antes, probaste ahí los paquetes que usas |

La etapa 4 puede ir antes o después de la 3. La 5 solo si copiar el código a RStudio te resulta incómodo.

**Revisión de diez minutos en tu Mac al final de la etapa 1**, porque no pude hacerla yo:
1. Agregar la app al Dock desde Safari y abrirla.
2. Responder un ejercicio y ver crecer `avance/mac.json`.
3. Cerrar el programa local, abrir la app y ver qué mensaje muestra.
4. Borrar los datos de la app y comprobar que el avance regresa.
5. Girar la Ciudad con trackpad y con teclado.
6. Apagar el wifi y repetir.

### 3.8 `CLAUDE.md` inicial

```markdown
# Alejandría
App personal de estudio. Un solo usuario. Repositorio privado.

- Antes de terminar: `npm run comprobar` (tipos, pruebas, fichas y R). Si falla, dilo.
- El contenido vive en `contenido/`. No escribas texto de estudio dentro de `src/`.
- `src/calculo` no importa React ni toca la pantalla.
- Ningún número aparece en una ficha sin su `oraculo.R`.
- No cambies `ciudad.json`, `src/calculo/azar.ts` ni el formato de eventos sin preguntar.
- No agregues paquetes sin preguntar. Di qué reemplaza y cuánto pesa.
- No copies texto, figuras ni ejercicios de libros. No subas archivos de libros ni `avance/`.
- Una ficha por sesión. No empieces la siguiente.
- Commits a nombre de Gonzalo, sin coautoría de Claude.
```

Al inicio bastan unas quince dependencias directas, y solo cuatro llegan a la pantalla: React, React DOM, idb y MiniSearch. Sugiero revisar versiones cada tres meses, en una sesión aparte: la app no está expuesta a internet. npm 12 ya [bloquea por defecto los programas de instalación](https://www.infoq.com/news/2026/08/npm-12-released/) de los paquetes, y la opción [`min-release-age`](https://docs.npmjs.com/cli/v11/using-npm/config) permite exigir, por ejemplo, 14 días de publicada.

### 3.9 Cambios al texto de arranque del plan

Agregar en La Ciudad: "Parte de la Ciudad en canvas de la maqueta. No agregues Three.js."

Agregar en CONTENIDO: "Solo escribe `requiere`; lo que cada ficha abre se calcula."

Agregar en PRUEBAS: "R corre con el paquete webr en Node y lee el mismo `ciudad.json` que la app. Borra los datos del navegador y comprueba que el avance regresa desde la carpeta."

Quitar de FUERA DE ALCANCE la palabra "Servidor" y poner: "Servidor en internet. El programa local que abre la app sí entra."

## 4. Lo que conviene descartar

- **Cuentas, base de datos en la nube y sincronización en vivo.** Un usuario y dos aparatos se resuelven uniendo dos archivos.
- **App nativa para iPad.** Ya decidiste no pagar la cuenta de desarrollador para ArtTracker, y sin ella vence cada semana.
- **Abrir un HTML suelto.** Se vería sin internet, pero no lo recomendaría para guardar avance: no encontré garantía de Safari para ese caso.
- **MDX.** Mezcla texto con componentes de React. Markdown simple sobrevive a un cambio de herramienta y lo puedes llevar a Quarto.
- **Un editor de fichas dentro de la app.** Coincido con el plan.
- **R en cada ficha.** 12 MB para mostrar un número que ya se calculó y comprobó.
- **Compartir código con ArtTracker.** Copia lo que sirva. Atar dos apps jóvenes complica ambas.

## 5. Límites de este trabajo y decisiones

**Riesgos principales**

| Riesgo | Cómo se controla |
|---|---|
| Construir reemplaza a estudiar | Una ficha por sesión; la etapa 2 no empieza hasta que uses la 1 |
| Claude se equivoca igual en la app y en R | Contraste con el libro antes de marcar `comprobada` |
| Safari borra datos | Copia en carpeta; simulacro de recuperación en la etapa 1 |
| La copia en carpeta falla sin avisar | La app muestra la fecha de la última copia y avisa si hay eventos sin copiar |
| Un paquete deja de mantenerse | Pocas dependencias; contenido en Markdown, YAML y R |

**No pude comprobar**
- Nada en Safari real, ni en Mac ni en iPad. En particular: la app del Dock desde `localhost`, el modo sin internet a través de Tailscale y si Tailscale conserva el nombre del sitio que el programa revisa.
- Qué paquetes de R de encuestas funcionan en webR.
- Tu repositorio ArtTracker. Sigue en pie mirarlo antes de empezar.
- El precio de Apple lo leí en la documentación de Tauri, no en la de Apple.
- La licencia de quarto-live no aparece en la página que leí.

**Te toca decidir**
1. ¿Vas a estudiar en el iPad sin internet? Si sí, Tailscale. Si no, basta una página privada de Claude.
2. ¿La carpeta de avance va en iCloud Drive o solo en la Mac? Sugiero iCloud, por si la Mac falla.
3. ¿Qué parámetros usa la Ciudad definitiva, los del plan o los de la maqueta? Sugiero los del plan, que ya tienen textos y ejercicios escritos.
