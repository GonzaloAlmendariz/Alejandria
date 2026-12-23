# Maquetación: orden sin espacios muertos

Los colores, las letras y las anotaciones de Alejandría funcionan. Lo que se ve desordenado viene de tres cosas: cada zona empieza en un borde distinto, el texto deja vacía la mitad derecha de la página y el panel amarillo se estira más que su figura. Las tres se corrigen con una retícula común, sin cambiar el estilo.

Nada de esto está en la app. La propuesta vive en `maquetacion/propuesta.css` y se pone encima solo para hacer las capturas.

## Cómo se ve
**La ficha, al abrirla**
![La ficha, hoy y propuesta](maquetacion/ficha-antes-y-despues.png)

**La ficha, hacia abajo**
![La ficha completa, hoy y propuesta](maquetacion/ficha-completa-antes-y-despues.png)

**La portada**
![La portada, hoy y propuesta](maquetacion/portada-antes-y-despues.png)

**La portada en iPad y teléfono**
![La portada en iPad y teléfono](maquetacion/portada-ipad-y-telefono.png)

**La ficha en una ventana mediana**
![La ficha en ventana mediana](maquetacion/ficha-ventana-mediana.png)

## Qué se revisó
Diez pantallas: portada, índice, capítulo, ficha, lista del laboratorio, una dinámica, repaso, ajustes, una guía y la guía de diseño. Cada una a 1440, 1100, 820 (iPad de pie) y 390 píxeles de ancho, de día y en Chromium. Además se midió la entrada de las 150 fichas a 1440 y a 1100.

## Problemas, del más al menos importante
1. **La portada se rompe en el iPad de pie.** El título queda cortado en "Alejandr", el faro cae al fondo de una columna azul casi vacía y dos rótulos se tocan. Es el único que impide leer algo.
2. **El panel amarillo sobra.** A 1440, bajo y sobre la figura quedan en promedio 234 píxeles vacíos, y más de 150 en 89 de las 150 fichas. Pasa porque el panel copia el alto de la columna de texto, que casi siempre es más larga.
3. **La mitad derecha de la ficha está vacía.** El texto mide 592 píxeles, que es una buena medida, pero va pegado a la izquierda de una página de 1216. Lo mismo ocurre en capítulo, repaso, guía y dinámicas.
4. **Hay cuatro bordes izquierdos.** En la misma ficha, a 1440, la barra empieza en 36, la figura en 44 y las secciones en 112. El texto de la entrada tampoco termina donde terminan las secciones. Ajustes va centrado con un borde propio.
5. **Los botones caen donde pueden.** "Imprimir" queda solo en una segunda fila y las ocho guías de la portada forman dos filas desparejas.
6. **Casi todo está a la misma distancia.** Entre secciones hay unos 144 píxeles, se relacionen o no. Lo grande separa igual que lo chico y la página se siente suelta.
7. **Detalles.** Los campos de "Con tus números" quedan a distinta altura si un rótulo ocupa dos renglones. Los tres recorridos no empiezan sus listas en la misma línea. En las dinámicas, el amarillo abre con un hueco antes de la primera línea.

## Las reglas que se proponen
**Un solo borde.** La barra, la figura, el texto y las secciones empiezan y terminan en las mismas dos líneas. Lo alineado se lee como relacionado, y así lo recomienda [Apple](https://developer.apple.com/design/human-interface-guidelines/layout.md). Un fondo de color sí puede llegar hasta el borde de la ventana.

**Doce columnas repartidas en 3, 6 y 3.** El título de la sección va en las tres primeras, la lectura en las seis del medio y los apuntes en las tres últimas. Las medidas que ya tiene la app calzan: seis columnas de 72 con cinco calles de 32 dan justo 592. El título acompaña mientras se baja, así siempre se sabe en qué parte se está. Doce columnas son la base que [Nielsen Norman Group](https://nngroup.com/articles/using-grids-in-interface-designs) considera suficiente para casi todo en escritorio.

**La lectura no se ensancha para llenar.** [Baymard](https://baymard.com/blog/line-length-readability) recomienda entre 50 y 75 caracteres por renglón, y la columna actual tiene unos 66. El espacio se ocupa con el título y los apuntes, no con renglones más largos.

**La figura manda el alto.** El amarillo mide lo que mide su figura. A su lado van la idea y los botones, que terminan a la misma altura. La fórmula y "Con tus números" pasan debajo. Si la figura es alta, como La Ciudad, suben a llenar el lado derecho.

**Más cerca lo que va junto.** Quedan 64 píxeles entre secciones y de 16 a 32 dentro de ellas, casi siempre en pasos de 8. El título queda más cerca de su texto que de la sección anterior, como pide el [principio de proximidad](https://www.nngroup.com/articles/gestalt-proximity/). Usar múltiplos de una misma medida es lo que da [ritmo vertical](https://alistapart.com/article/settingtypeontheweb).

**Los grupos llenan su fila.** Cuatro botones van en dos por dos, y ocho guías en cuatro columnas iguales. Ninguno queda solo.

**Decide el ancho de la ventana, no el aparato.** Una ventana angosta en la Mac se trata igual que un iPad. Es lo que piden [Android](https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes) y Apple. Desde 1200 píxeles hay tres zonas, desde 961 la entrada va en dos lados y por debajo todo va en una columna.

Para que las listas vecinas empiecen en la misma línea se usa [subgrid](https://web.dev/articles/css-subgrid), que Safari entiende desde la versión 16.

## Qué cambia en las 150 fichas
| A 1440 píxeles | Hoy | Propuesta |
|:--|--:|--:|
| Vacío junto a la figura, en promedio | 234 | 22 |
| Fichas con más de 150 vacíos en el amarillo | 89 | 2 |
| Vacío en el lado del texto, en promedio | 21 | 52 |
| Fichas con más de 150 vacíos en el texto | 11 | 19 |
| Fichas que se salen por el costado | 0 | 0 |
| Fórmulas que cambian flechas por números, de 248 | 0 | 9 |

A 1100 el vacío junto a la figura baja de 264 a 35.

**Lo que la propuesta empeora.** Son dos cosas:
- En 19 fichas de texto corto y figura alta, como "Cuotas", queda un blanco a la derecha. Antes eran 11.
- Nueve fórmulas de demostración pierden sus flechas a 1440, porque la columna es más angosta. Se arregla acortando esas notas o dejando que esos pasos usen también la zona de apuntes. Son una en cada una de estas fichas: `altura-prob`, `altura`, `curvatura`, `delta`, `densidad`, `gini`, `minimo`, `pedacitos` y `propios`.

## Si se aprueba
1. **El iPad.** Se puede corregir solo, sin esperar el resto.
2. **Borde común, barra y ficha.** `app.css`, y en `Ficha.tsx` medir la figura para decidir qué sube. Hoy esa decisión la simula `comparar.cjs`.
3. **Portada.**
4. **Capítulo, guía, dinámicas, repaso y ajustes,** con las mismas tres zonas. Todavía no tienen maqueta.
5. **Guía de diseño.** Una sección "Retícula" con estas reglas y una prueba que falle si una pantalla se sale del borde común.

## Qué falta probar
Safari, un iPad y un teléfono de verdad, la ventana de Electron, el modo de noche con la propuesta puesta, el modo Estudiar y la impresión. Las reglas nuevas no se aplican al imprimir, pero no se comprobó en papel.

## Repetir las medidas
```
npm run build && npx vite preview --port 4391
node docs/investigacion/maquetacion/comparar.cjs mide 1440
node docs/investigacion/maquetacion/comparar.cjs fotos /tmp/capturas
```
