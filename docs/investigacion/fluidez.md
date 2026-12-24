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
Las dos versiones llevan ya el nuevo orden de pantallas.

| Medida | Computadora | Teléfono lento |
|:--|:--|:--|
| Del capítulo a "Error estándar" | 335 a 144 ms | 1123 a 432 ms |
| Del capítulo a "Cuatro varianzas" | 136 a 63 ms | 677 a 231 ms |
| Mayor congelamiento, "Error estándar" | 212 a 58 ms | 697 a 188 ms |
| Mayor congelamiento, "Cuatro varianzas" | 78 ms a menos de 50 | 436 a 99 ms |
| Abrir el buscador, cuatro segundos después de entrar | 47 a 7 ms | 119 a 32 ms |
| Abrir el buscador recién entrando | 36 a 28 ms | 144 a 128 ms |
| Lo que se mueve la página al volver | hasta 925 px a 0 | hasta 1910 px a 0 |
| Archivo principal | 1475 a 857 kB | igual |

Cada cambio de ficha es la mediana de tres intentos, y cada apertura de la app, de cinco. El buscador se midió una vez por aparato. Entre una corrida y otra los tiempos varían: "Error estándar" en computadora dio entre 282 y 335 ms antes del cambio.

En el teléfono lento se ve primero la ficha y el resto se acomoda enseguida. Abrir la app en la portada quedó casi igual, de 368 a 324 ms. Justo después hay algo más de trabajo, de 45 a 81 ms trabados, y no busqué de qué parte viene.

La medida "salto" sigue marcando 0.345 en "Error estándar" y 0.125 en "La regresión como promedio condicional". Grabé los cuadros que se pintan de verdad: la entrada sale completa en el primero, y las piezas se reparten antes de pintarlo. Antes se veían dos o tres cuadros a medio armar.

## Cómo quedó hecho
- `src/comun/ritmo.ts` recuerda el lugar de cada parada del historial, también al recargar. Lo sostiene hasta segundo y medio mientras llegan las figuras, y lo suelta al primer gesto.
- El mismo archivo acomoda la ficha por partes, de arriba abajo y en los ratos libres, con `content-visibility`. Al terminar no queda nada puesto. Saltar a una sección o imprimir acaba primero lo que falte.
- La pantalla anterior se queda hasta que la ficha y sus figuras están listas, 400 ms como máximo. Así la entrada se dibuja de una vez.
- `src/pantallas/reparto.ts` acomoda las piezas junto a la figura antes de pintar, y repite si faltaba llegar una letra.
- El índice del buscador se arma de a cinco fichas, en ratos libres, desde un segundo y medio después de abrir. Armado de golpe daba un tirón de 150 ms al desplazarse en el teléfono lento.
- Las letras de fórmulas y notas se piden al abrir la app. Si llegaban con la ficha a la vista, la movían.
- No se agregó ninguna animación. "Reducir movimiento" sigue igual.

## Figuras lentas, corregidas
Peor tiempo de respuesta a un toque, en el teléfono lento, medido con `--figuras` el mismo día y en la misma máquina. Los resultados que muestran son los mismos que antes.

| Figura | Antes | Después | Cambio |
|:--|:--|:--|:--|
| `sortear-manzanas` (cap. 6) | 227 ms | 35 ms | Los 500 sorteos se guardan por diseño |
| `buen-estimador` (cap. 20) | 176 ms | 97 ms | Las listas no se copian. Es la primera vez, después las recuerda |
| `mita` (cap. 14) | 174 ms | 42 ms | Los 150 mapas se calculan sin copias y se guardan por posición del mando |
| `no-responde` (cap. 8) | 138 ms | 53 ms | Los sorteados se guardan por tamaño de muestra |
| `ultimo` (cap. 7) | 66 ms | 63 ms | Las 1500 encuestas se guardan por método. "Otras sesenta encuestas" ya no las repite |
| `svd` (cap. 19) | 57 ms | 25 ms | Cada faro es una imagen y no 784 cuadros |

Una segunda medición varía hasta unos 30 ms.

## Sin probar
Safari, un iPhone, un iPad y la Mac de verdad. `content-visibility` ya está en los navegadores principales según [web.dev](https://web.dev/blog/css-content-visibility-baseline). Donde falte, la ficha se acomoda de golpe, como antes.

## Repetir la medida
```
npm run build
node scripts/qa/fluidez.mjs                  # todo menos las figuras
node scripts/qa/fluidez.mjs --figuras        # cada figura, en el teléfono lento
node scripts/qa/fluidez.mjs --dist=carpeta   # otra versión ya construida
```
