# Fluidez: dónde se cortaba la lectura

Medido el 23 de diciembre de 2026 en Chromium, con `scripts/qa/fluidez.mjs`. El teléfono es de 390 por 844 con el procesador cuatro veces más lento. Son tiempos de laboratorio: sirven para comparar, no para saber cuánto tarda un aparato concreto.

## Lo que más cortaba
1. **Volver atrás llevaba al inicio de la página.** También se perdían la vista y el filtro del Índice, y el paso en el modo Estudiar.
2. **Las fichas largas congelaban la pantalla al abrirse.** "Error estándar" tiene 13 863 elementos y el navegador acomodaba todos antes de mostrar el primero. Las notas a mano se colocaban todas a la vez.
3. **Entre una ficha y otra aparecía una pantalla casi vacía**, "Abriendo la ficha", por un instante.
4. **La app cargaba al abrir las fórmulas de las 150 fichas.** Solo las usa el cuadro de un término.
5. **El buscador armaba su índice cada vez que se abría.**

El desplazamiento ya iba bien: en computadora no se perdió ningún cuadro en las cuatro fichas medidas.

## Antes y después
| Medida | Computadora | Teléfono lento |
|:--|:--|:--|
| Del capítulo a "Error estándar" | 271 a 98 ms | 1351 a 513 ms |
| Del capítulo a "Cuatro varianzas" | 177 a 73 ms | 833 a 288 ms |
| Mayor congelamiento, "Error estándar" | 174 ms a menos de 50 | 744 a 216 ms |
| Mayor congelamiento, "Cuatro varianzas" | 116 ms a menos de 50 | 521 a 139 ms |
| Abrir el buscador | 50 a 11 ms | 153 a 44 ms |
| Lo que se mueve la página al volver | hasta 919 px a 0 | hasta 1886 px a 0 |
| Archivo principal | 1399 a 828 kB | igual |

Cada cambio de ficha es la mediana de tres intentos. El buscador se midió una vez por aparato. En el teléfono lento se ve primero la ficha y el resto se acomoda enseguida.

Abrir la app en la portada quedó casi igual: la primera imagen pasó de 308 a 284 ms en el teléfono lento (mediana de diez). Justo después hay un poco más de trabajo, de 36 a 86 ms trabados, y no busqué de qué parte viene. Abrir directo en "Error estándar" bajó de 1276 a 668 ms.

## Cómo quedó hecho
- `src/comun/ritmo.ts` recuerda el lugar de cada parada del historial, también al recargar. Lo sostiene hasta segundo y medio mientras llegan las figuras, y lo suelta al primer gesto.
- El mismo archivo acomoda la ficha por partes, de arriba abajo y en los ratos libres, con `content-visibility`. Al terminar no queda nada puesto. Saltar a una sección o imprimir acaba primero lo que falte.
- La pantalla anterior se queda hasta que la ficha está lista, 400 ms como máximo.
- Las letras de fórmulas y notas se piden al abrir la app. Si llegaban con la ficha a la vista, la movían.
- No se agregó ninguna animación. "Reducir movimiento" sigue igual.

## Figuras lentas, sin corregir
No se tocaron porque sus archivos se están editando en otros hilos. Es el peor tiempo de respuesta a un toque, en el teléfono lento. Para que un mando se sienta pegado al dedo hacen falta unos 16 ms.

| Figura | Tiempo | Causa |
|:--|:--|:--|
| `sortear-manzanas` (cap. 6) | 243 ms | repite 500 sorteos aunque solo se pida "Otro sorteo" |
| `mita` (cap. 14) | 204 ms | por revisar |
| `no-responde` (cap. 8) | 198 ms | repite 500 encuestas en cada toque |
| `svd` (cap. 19) | 194 ms | rehace 1568 cuadritos por movimiento; conviene un `canvas` |
| `buen-estimador` (cap. 20) | 182 ms | 1200 muestras la primera vez; después las recuerda |
| `ultimo` (cap. 7) | 117 ms | por revisar |

En `sortear-manzanas` y `no-responde` basta guardar los resultados por combinación de mandos, como ya hace `buen-estimador`.

## Sin probar
Safari, un iPhone, un iPad y la Mac de verdad. `content-visibility` ya está en los navegadores principales según [web.dev](https://web.dev/blog/css-content-visibility-baseline). Donde falte, la ficha se acomoda de golpe, como antes.

## Repetir la medida
```
npm run build
node scripts/qa/fluidez.mjs                  # todo menos las figuras
node scripts/qa/fluidez.mjs --figuras        # cada figura, en el teléfono lento
node scripts/qa/fluidez.mjs --dist=carpeta   # otra versión ya construida
```
