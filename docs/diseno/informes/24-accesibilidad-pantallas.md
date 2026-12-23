# 24. Mac, iPad, teléfono y accesibilidad

Investigación para la propuesta de Alejandría, 22 de diciembre de 2026 (hora de Lima).

La maqueta parte bien: pasa casi todas las reglas automáticas, los textos de estudio tienen contraste de sobra y casi todo se maneja con el teclado. Lo que falla son cosas que una captura no muestra: girar sin arrastrar, volver al lugar donde se estaba leyendo, líneas más largas de lo que dice la propia guía y fórmulas que no se leen como fórmulas.

**Cómo se revisó.** Leí el código completo de la maqueta (versión 1797933661-35a3), lo ejecuté en un entorno que simula la página pero no la dibuja (jsdom 31.3), pasé axe-core 4.14 por las ocho pantallas y calculé aparte los contrastes, la simulación de daltonismo y el largo real de las líneas con la letra Newsreader. **Nadie la ha abierto todavía en un navegador real.** Lo intenté: mi navegador no puede abrir esa página y el Chrome de la Mac de Gonzalo no estaba conectado. Todo lo que depende de ver o tocar queda marcado en la sección 5.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto. "Falla" quiere decir que incumple un criterio de la norma vigente, WCAG 2.2 (niveles A y AA).

| N.º | Cambio | Dónde | Por qué | Esfuerzo |
|---|---|---|---|---|
| 1 | **Botones para girar cada figura 3D**: izquierda, derecha, más desde arriba, más de frente y volver al inicio | La Ciudad (capítulo 1, ficha y laboratorio) y el cubo | Hoy solo se gira arrastrando o con flechas del teclado. Falla 2.5.7: el teclado no cuenta como alternativa. En iPad, además, el dedo no puede inclinar la figura, porque el gesto vertical está reservado para bajar la página | Bajo |
| 2 | **La app recuerda dónde ibas y te lleva al título correcto**: guarda la altura de lectura de cada pantalla, pone el foco en el título y cambia el nombre de la pestaña | Toda la app | Hoy, al volver atrás, la página se va arriba. En una app de consulta, donde se salta de capítulo a ficha y de vuelta, es el tropiezo más frecuente | Bajo |
| 3 | **Fórmulas de verdad, con su frase "En palabras"** y los botones de símbolos debajo, no adentro | Todas las fichas y capítulos | Hoy la fórmula es texto suelto. La cuenta de matrices se lee "2 ×10+1 ×0.51=2.51" | Medio |
| 4 | **Líneas de lectura de unos 65 caracteres**: `max-width: 28em` en lugar de `62ch` | Texto de capítulos y fichas | La guía dice "máximo 62 caracteres", pero la unidad `ch` mide el ancho del cero. Medido con la letra real: 73 en Mac y 81 en iPad vertical | Bajo |
| 5 | **Un rojo solo para figuras, `#b92f1d`, con borde claro donde cruce el azul** | La línea del valor real, en todas las figuras | Es la referencia de cada figura y tiene 2.86 a 1 contra el amarillo (2.48 en oscuro). Se piden 3 a 1 | Bajo |
| 6 | **Los intervalos y barras que "no" se dibujan huecos, con borde tinta** | "Lanza las redes" y "La misma encuesta, repetida 500 veces" | Blanco sobre amarillo da 1.71 a 1: justo los casos que fallan son los que menos se ven | Bajo |
| 7 | **El velero y el reflejo se mueven una vez y paran** antes de 5 segundos | Portada | Falla 2.2.2, nivel A: se mueven sin fin junto al texto. Respetar "reducir movimiento" ayuda, pero la norma pide poder detenerlo | Bajo |
| 8 | **Buscador que siempre lleva a algún lado** y avisa cuántos resultados hay | Portada e índice | Buscar "varianza" da cinco resultados y ninguno se abre. El mensaje de "nada" no se anuncia (falla 4.1.3) | Medio |
| 9 | **Espacio reservado para la barra de abajo** y cabecera que se suelta en pantallas bajas | iPad vertical y teléfono | La barra puede tapar por completo el control enfocado (falla 2.4.11). En teléfono apaisado, cabecera y barra ocupan el 32 % del alto | Bajo |
| 10 | **Respuestas escritas a mano en papel o en el iPad; en la app solo se escribe el resultado** | Ejercicios | Escribir álgebra con teclado es lento y es otro aprendizaje. Un número con vista previa alcanza para casi todo el temario | Medio |
| 11 | **Apariencia: claro, oscuro o según el sistema, y tres tamaños de letra** | Un botón en la cabecera | La página ya admite forzar el tema, pero no hay con qué cambiarlo. Todos los tamaños están en píxeles fijos | Bajo |
| 12 | **Teléfono: consulta y repaso, no estudio** | Alcance de la primera versión | Ver la tabla de la sección 1.2 | Bajo: es dejar cosas fuera |

### 1.1 Ajustes por aparato

| | Mac (principal) | iPad | Teléfono |
|---|---|---|---|
| **Para qué** | Estudiar el capítulo, explorar en el laboratorio, copiar código de R | Leer en el sillón, mover figuras, resolver con lápiz en una hoja aparte | Buscar un concepto, repasar, responder una pregunta |
| **Composición** | Texto a la izquierda, margen a la derecha; en la ficha, figura fija mientras el texto avanza | Horizontal: igual que en Mac. Vertical: figura arriba, texto debajo, mandos pegados a la figura | Una columna. Idea, figura y resultado, en ese orden |
| **Texto** | 19 px, 28em de ancho | 20 px, 28em de ancho | 18 px, ancho completo menos 40 px: unos 44 caracteres |
| **Mandos** | Desde 28 px de alto; la maqueta usa 46 y está bien | 44 px o más, con 8 px entre ellos | 48 px, en la mitad de abajo |
| **Girar 3D** | Arrastrar, flechas o botones | Arrastrar de lado o botones | Solo botones y tres vistas fijas. El dedo queda libre para bajar la página |
| **Números** | Teclado | Teclado en pantalla con coma y punto | Teclado decimal, más un botón "±" cuando pueda ser negativo |
| **Fórmula larga** | Completa | Completa o partida en el signo igual | Partida en renglones. Si no se puede, se desliza dentro de su caja, con un borde que avise que sigue |
| **Atajos** | `/` buscar, `Esc` cerrar, flechas para girar | Los mismos, si hay teclado | Ninguno |

El corte entre composiciones debe depender del ancho de la zona, no del aparato. En iPad la app puede ocupar media pantalla (unos 590 px), y ahí le toca la composición de teléfono. En CSS eso se hace con consultas de contenedor.

### 1.2 Qué queda fuera del teléfono

| Se queda | Se queda en versión corta | Queda fuera |
|---|---|---|
| Buscador e índice | Ficha: idea, figura con tres vistas, fórmula, cuándo vale | Laboratorio completo |
| Repaso y preguntas de opciones | Capítulo: se puede leer, con las figuras en su resultado final | Arrastrar puntas de flechas y techos de casas |
| "Seguir donde quedaste" | Código de R: se ve y se copia, sin edición | Ejercicios de matriz de 3 × 3 y escritura de fórmulas |
| | | Comparar dos figuras lado a lado |

Donde algo quede fuera, el teléfono no muestra una versión rota. Muestra una imagen fija del resultado y una frase: "Esta figura se mueve en la Mac o el iPad. Aquí ves cómo termina con 100 hogares."

---

## 2. Hallazgos con su evidencia

### 2.1 Auditoría de la maqueta

**Lo que ya está bien (comprobado).**

- axe-core no encontró ninguna falla de WCAG en las ocho pantallas. Solo marcó un salto de títulos en la portada: pasa del título principal a uno de tercer nivel. No pude correr ahí las reglas de contraste ni de tamaño táctil, porque necesitan la página dibujada; las calculé aparte.
- Contraste de texto en capítulos, fichas y botones, en claro y oscuro: de 4.74 a 17.94. El mínimo es 4.5. La única excepción está en el cartel de la portada (tabla de abajo).
- Botones de 44 a 46 px de alto. La norma pide 24 por 24 ([W3C, tamaño del objetivo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). Apple recomienda 44 en iPad y iPhone, con mínimo de 28, y 28 en Mac, con mínimo de 20 ([Apple, accesibilidad](https://developer.apple.com/design/human-interface-guidelines/accessibility.md)).
- Las figuras que se arrastran para cambiar un valor (casas, flechas) tienen al lado casillas para escribirlo. Eso cumple 2.5.7.
- Los términos en inglés del índice están marcados como inglés, y las animaciones que explican algo respetan "reducir movimiento".

**Lo que falla o conviene arreglar.**

| Criterio | Nivel | Qué pasa en la maqueta | Resultado |
|---|---|---|---|
| 2.2.2 Pausar, detener | A | Velero (7 s) y reflejo (5 s) con repetición infinita en la portada | Falla |
| 2.5.7 Arrastrar | AA | Tres lienzos de La Ciudad y el cubo solo giran arrastrando o con teclado | Falla |
| 2.4.11 Foco no tapado | AA | Barra inferior fija de 61 px sin espacio reservado (`scroll-padding-bottom`) | Falla probable hasta 860 px de ancho |
| 4.1.3 Mensajes de estado | AA | "Nada con esas palabras todavía" no se anuncia. En la prueba de entrada, la zona que anuncia se borra y se crea de nuevo en cada respuesta | Falla la primera; la segunda es poco fiable |
| 1.4.11 Contraste de gráficos | AA | Rojo sobre amarillo 2.86 (oscuro 2.48). Blanco sin borde sobre amarillo 1.71 (oscuro 1.98) | Falla en los intervalos; en la línea roja la salva a medias el rótulo con el valor |
| 1.4.3 Contraste de texto | AA | En el cartel, "El laboratorio" cae sobre los dos haces de luz: 4.21 en claro y 3.53 en oscuro. Se arregla bajando la opacidad de los haces de 0.13 y 0.17 a 0.06, o subiendo el rótulo | Falla, por poco |
| 1.3.1 Estructura | A | "Hogares por muestra", "Confianza" y similares son párrafos sueltos, no el nombre de su grupo de botones. Las fórmulas son texto corrido | Falla |
| 4.1.2 Nombre y función | A | Lienzos que reciben foco y teclas, pero se declaran como imagen | Dudoso |
| 2.4.2 Título de página | A | Las ocho pantallas se llaman "Maqueta de Alejandría" | Falla si cada pantalla cuenta como página |
| 2.4.3 Orden del foco | A | Al pulsar "Seguir leyendo", el foco se pierde y vuelve al inicio del documento (comprobado) | Conviene arreglarlo |

Dos precisiones de la norma que cambian el diseño:

- "Lograr el equivalente con teclado no cumple por sí solo" el criterio de arrastre. El ejemplo del W3C para un mapa es el que propongo: botones para mover la vista ([W3C, movimientos de arrastre](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)).
- Un botón no necesita un fondo que contraste si su texto y su posición dejan claro que es un botón ([W3C, contraste no textual](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html)). Por eso los botones secundarios grises (1.14 a 1) no son una falla y no propongo ponerles borde.

**Otros tropiezos que encontré en el código.**

- **Las comas.** Los ejercicios cambian la primera coma por punto. Quien escriba "1,250" para decir mil doscientos cincuenta recibe 1.25. Hoy ninguna respuesta pasa de mil, así que no se nota.
- **La inclinación con el dedo.** Las figuras 3D declaran `touch-action: pan-y`, que entrega el gesto vertical a la página. Es una buena decisión, porque evita quedarse atrapado en la figura, pero deja sin inclinación a quien usa el dedo.
- **Rótulos de figuras que se achican.** La figura de las casas y las de matrices escalan con el ancho. En un teléfono de 390 px sus letras quedan entre 13 y 14 px; en uno de 320, entre 10.5 y 11, por debajo del mínimo de 14 que fija la propia guía visual. Las otras figuras ya recalculan su tamaño y no tienen este problema.
- **La letra viene de Google Fonts.** Sin conexión se pierde y cambian los cortes de línea. Hay que incluirla en la app.

### 2.2 Lectura larga en pantalla

**Pantalla o papel.** Un metaanálisis de 54 estudios encontró una ventaja pequeña del papel (g = −0.21), concentrada en textos informativos (−0.27) y ausente en los narrativos. Es mayor con límite de tiempo (−0.26) que leyendo al propio ritmo (−0.09) ([Delgado y otros, 2018](https://www.uv.es/lasalgon/papers/Delgado%202018%20dont%20throw%20away%20your%20printed%20books.pdf)). Con tabletas la desventaja baja a la mitad (−0.11), aunque llega a −0.23 en universitarios ([Salmerón y otros, 2023](https://www.uv.es/lasalgon/papers/Salmeron%202023%20manuscript_tablets.pdf)).

*Lo que infiero:* no hay que ponerle reloj a la lectura, y vale la pena que cada ficha se imprima bien en una hoja. Eso también resuelve el lápiz: la ficha en PDF se anota en el iPad sin construir nada.

**Ancho de línea.** Aquí las fuentes no coinciden del todo:

- La lectura es más rápida con líneas largas, de hasta 100 caracteres.
- La comprensión fue mejor con 55 que con 100 en un estudio de 2001, y los lectores prefieren 55 ([Dyson, revisión de 2004](https://gwern.net/doc/design/typography/2004-dyson.pdf)).
- Otra revisión cuenta ese mismo estudio de otra manera: la que perdió fue la línea de 25 ([Nanavati y Bias, 2005](https://journals.uc.edu/index.php/vl/article/download/5765/4629/7442)). No pude leer el original para zanjarlo.
- Un análisis de 108 diarios digitales españoles concluye que no hay consenso científico sobre lo óptimo en pantalla. Encuentra 18 px como tamaño más usado ([Redalyc](https://www.redalyc.org/journal/5894/589466337012/589466337012.pdf)).

Entre 55 y 70 caracteres es un rango prudente, no una ley. Lo que sí es un hecho es que la maqueta no cumple su propia regla:

| Pantalla | Regla escrita | Línea típica real | La más larga |
|---|---|---|---|
| Mac, capítulo (columna de 600 px) | 62 | 73 | 78 |
| iPad vertical (62ch = 667 px) | 62 | 81 | 86 |
| Con `28em` (532 px a 19 px) | | 65 | 69 |
| Teléfono de 390 px, a 18 px | | 44 | 48 |

Medido con los 20 párrafos largos de la maqueta y Newsreader 400. La letra de la página ajusta su forma según el tamaño, así que en pantalla puede variar en unos pocos caracteres.

**Teléfono.** En un estudio con 276 personas, los textos difíciles se entendieron parecido en teléfono y computadora, pero tomaron unos 30 milisegundos más por palabra: se compensa leyendo más lento ([NN/g](https://www.nngroup.com/articles/mobile-content/)). El estudio midió lectura corrida y no comparar ni navegar, que es lo que pide una figura con su fórmula. Por eso el teléfono queda para consulta y repaso.

### 2.3 Claro y oscuro

- Con vista normal, el fondo claro rinde algo mejor, sobre todo con letra chica. La gente no suele notar esa diferencia ([NN/g, resumen de estudios](https://www.nngroup.com/articles/dark-mode/)).
- En gráficos, un estudio en línea con 104 participantes no encontró un ganador: a cada persona le va mejor uno u otro, y no siempre el que prefiere ([arXiv 2409.10841](https://arxiv.org/html/2409.10841v1)).

Conclusión: claro por defecto, oscuro disponible y elección propia.

**El problema del amarillo en oscuro.** Las escenas pasan de `#f3be3e` a `#e6b033`. Contra un fondo casi negro, su luminancia es unas 60 veces mayor, y ocupan la pantalla de lado a lado. De noche va a deslumbrar. Bajar el amarillo no sirve: con un ocre más oscuro, el azul y el rojo de las figuras pierden contraste (con `#b88a24`, el azul baja a 2.72 y el rojo a 1.56). Propongo dejar el amarillo igual pero **reducir su superficie**: en oscuro, la escena es una lámina con márgenes de papel oscuro alrededor, y no una banda completa. Falta verlo en una pantalla de verdad.

### 2.4 Color y daltonismo

Alrededor del 8 % de los hombres de ascendencia noreuropea confunde rojos y verdes ([Wong, Nature Methods, 2011](https://nature.berkeley.edu/garbelottoat/wp-content/uploads/nmeth.1618.pdf-WT.pdf)). La paleta de la maqueta es una buena elección, porque no enfrenta rojo con verde. Simulé los tres tipos de daltonismo con el modelo de Machado (2009):

| Par | Diferencia normal | Peor caso simulado | Lectura |
|---|---|---|---|
| Rojo y azul | 45 | 45 (normal) | Se distinguen siempre por el tono |
| Azul y tinta | 26 | 25 | Se distinguen, pero en puntos o trazos finos se parecen |
| Rojo y amarillo | 43 | 24 | Se distinguen; la línea fina necesita el rojo más oscuro |
| Blanco y amarillo | 30 | 26 | La diferencia existe, pero de luz hay muy poca (1.6 a 1.9) |

Son diferencias de color CIEDE2000: cerca de 2 apenas se nota y más de 20 es clara.

El punto débil no es el tono sino la luz. Rojo y azul tienen casi la misma (1.74 a 1), así que la línea del valor real se pierde cuando cruza la montaña azul. Se arregla con un borde claro de 1.5 px a cada lado. Regla general: **cada papel lleva color y forma.** Población, blanco con borde. Muestra, tinta llena. Estimación, azul lleno. Valor real, línea roja con rótulo. Lo que falla, hueco.

### 2.5 Fórmulas

**Las que no caben.**

- MathJax 4 parte las fórmulas en renglones de forma automática, también las que van dentro del texto. Permite elegir entre partir, achicar o deslizar ([documentación](https://docs.mathjax.org/en/v4.0/output/linebreaks.html)).
- KaTeX es la otra opción habitual. En la página de opciones que leí no encontré partición automática para fórmulas centradas.
- Los navegadores actuales dibujan MathML sin ayuda: Safari desde la versión 10, Chrome desde la 109 y Firefox desde siempre ([Can I use](https://www.caniuse.com/mathml)).

Mi recomendación: KaTeX, generando las fórmulas al construir la app, y **escribir cada fórmula larga en dos versiones**, una de un renglón y otra partida a mano en el signo igual. Son pocas por capítulo y partirlas con criterio enseña más que un corte automático. Si el hilo de arquitectura (25) prefiere MathJax 4, la partición automática es una buena razón. Achicar la fórmula queda descartado: los subíndices son lo primero que se vuelve ilegible.

**Las que se escuchan o se leen en palabras.** KaTeX entrega por defecto la versión visual y además MathML para accesibilidad ([opciones](https://katex.org/docs/options.html)). En 2021 un usuario reportó que un lector de pantalla no la veía ([discusión](https://www.github.com/KaTeX/KaTeX/discussions/3120)); no pude comprobar si sigue igual. Probé cómo sonarían en español nuestras fórmulas con Speech Rule Engine, el programa que genera la voz de MathJax:

- Error estándar: "…igual empezar raíz cuadrada paréntesis izquierdo 1 menos empezar fracción n entre mayúscula N finalizar fracción…". Es correcta y pesada.
- El vector (2, 1) sale como **"binomial 2 en 1"**. Es un error de sentido, y justo en álgebra lineal.

Por eso cada fórmula debe llevar su frase escrita a mano. Le sirve a cualquiera, y a Gonzalo más: él mismo dice que se pierde cuando se empieza por la fórmula.

**Un cuidado técnico.** La idea de tocar cada símbolo es de lo mejor de la maqueta. Pero KaTeX marca su parte visual como oculta para los lectores de pantalla (lo comprobé), y un botón no puede vivir dentro de algo oculto. Solución: la fórmula se dibuja entera y debajo va una fila de botones, "n: tu muestra", "S: cuánto varían", "1 − n/N: los que faltan". Al tocar uno se resalta su parte en la fórmula y en la ciudad.

### 2.6 Escribir matemática

- **A mano contra teclado.** En un estudio con 55 escolares, quienes escribieron ecuaciones a mano resolvieron más y más rápido que quienes las teclearon, pero no aprendieron más. Escribir a mano con un aparato inadecuado, como el mouse, empeoró el resultado ([Informatics in Education, 2022](https://www.infedu.vu.lt/journal/INFEDU/article/694)).
- **Validar antes de corregir.** STACK, un sistema universitario de ejercicios de matemática, primero revisa que la respuesta esté bien escrita, sin castigar, y solo después la califica ([documentación](https://docs.stack-assessment.org/en/Students/Answer_assessment/)).
- **Si algún día hace falta un editor de fórmulas,** MathLive es de código abierto (licencia MIT), trae teclado para teléfono y tableta y salida para lectores de pantalla ([repositorio](https://raw.githubusercontent.com/arnog/mathlive/master/README.md)).
- **Lápiz en el iPad.** Hubo una falla de Safari que perdía trazos con la escritura a mano del sistema activada, y figura como corregida ([WebKit 217430](https://bugs.webkit.org/show_bug.cgi?id=217430)). Hay un reporte posterior del mismo síntoma en otro navegador, que se arregló apagando esa función ([dev.to](https://dev.to/skyjinxx/ipados-scribble-interfering-with-apple-pencil-canvas-drawing-in-web-browsers-3ba7)). Es terreno inestable para construir un cuaderno propio.

### 2.7 El iPad puede borrar el avance

Safari borra lo que una página guardó en el navegador después de siete días de uso sin que se visite esa página. Las apps agregadas a la pantalla de inicio llevan su propia cuenta, y WebKit no espera que se les borre ([WebKit, 2020](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)). Una explicación más reciente habla de borrado por falta de uso o de espacio, y de pedir almacenamiento persistente, que Safari concede según su propio criterio. Abrir la app desde la pantalla de inicio cuenta a favor ([WebKit, política de almacenamiento](https://webkit.org/?p=14403)).

El plan guarda el avance en el navegador. Para el iPad eso obliga a tres cosas: instalarla en la pantalla de inicio, pedir almacenamiento persistente y ofrecer "Guardar una copia". Le interesa también a los hilos 18 y 25.

### 2.8 Cambio de pantalla

En pruebas con usuarios, llevar el foco al título de la nueva pantalla fue lo que mejor funcionó para quienes usan lector. Para quienes amplían la pantalla, solo anunciar el cambio sirvió de poco. Los contornos en cosas que no se pueden pulsar confundieron a algunos ([Gatsby y Fable, 2019](https://www.gatsbyjs.com/blog/2019-07-11-user-testing-accessible-client-routing)). Por eso el título recibe el foco sin dibujar contorno.

---

## 3. Listo para usar

### 3.1 Correcciones de estilo

Nada de esto cambia la dirección visual.

```css
:root{
  --rojo-figura:#b92f1d;      /* 3.51 sobre la escena clara, 3.05 sobre la oscura */
  --halo:#fff;
}
/* tamaños en rem: 1.1875rem = 19 px */
.leer{font-size:var(--lectura-px,1.1875rem);max-width:28em}
.sec{grid-template-columns:minmax(0,33.25rem) minmax(0,1fr)}   /* 28em de una letra de 19 px */

/* la barra de abajo nunca tapa lo que tiene el foco */
html{scroll-padding:80px 0 16px}
@media (max-width:860px){
  html{scroll-padding-bottom:calc(84px + env(safe-area-inset-bottom,0px))}
  body{padding-bottom:calc(62px + env(safe-area-inset-bottom,0px))}
}
/* pantallas bajas: teléfono apaisado o mucho aumento */
@media (max-height:480px){ .cab{position:static} html{scroll-padding-top:16px} }

.port{min-height:calc(100svh - 65px)}

/* el velero saluda una vez */
.bote{animation:bote 4.5s ease-in-out 1}
.bri{animation:bri 2.2s ease-in-out 2;animation-delay:0s!important}

h1[tabindex="-1"]:focus{outline:none}

@media print{
  .cab,.nav,.giro,.fila,.pie{display:none}
  .escena{background:#fff;border:1px solid #15171b}
  .tras{display:block!important}
  .leer{max-width:none;font-size:11pt}
}
```

En la cabecera de la página: `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`. Nunca `user-scalable=no`.

### 3.2 Cambio de pantalla y botones de giro

Probado sobre una copia de la maqueta en jsdom: el título cambia, el foco llega al `h1`, al volver se pide la altura guardada, un toque gira el cubo y axe sigue sin encontrar fallas.

```js
const alturas = {}; let actual = null;
function alCambiarPantalla(seccion){            // se llama después de mostrarla
  const primera = actual === null; actual = seccion.dataset.p;
  const h = [...seccion.querySelectorAll('h1')].find(x => !x.closest('[hidden]'));
  document.title = `${h.textContent} · Alejandría`;
  if (primera) return;
  h.tabIndex = -1; h.focus({preventScroll:true});
  scrollTo(0, alturas[actual] || 0);
}
addEventListener('scroll', () => { if (actual) alturas[actual] = scrollY }, {passive:true});
```

Botones: grupo con nombre "Girar la figura" y cinco acciones, "Girar a la izquierda", "Girar a la derecha", "Más desde arriba", "Más de frente" y "Volver al inicio". Cada toque mueve unos 27 grados. En teléfono se reemplazan por tres vistas: "De frente", "En diagonal" y "Desde arriba".

Para saltar a una sección desde un botón, no se restaura la altura guardada: manda la sección.

### 3.3 Leer un número escrito por una persona

Trece casos probados, sin fallas.

```js
function leeNumero(txt){
  let t = String(txt).trim().replace(/[\u2212\u2013]/g,'-').replace(/\s+/g,'');
  if (!t) return {estado:'vacio'};
  const pct = t.endsWith('%'); if (pct) t = t.slice(0,-1);
  const uno = s => {
    if (/^-?[1-9]\d{0,2}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g,'');  // 1,250
    else if (/^-?\d*,\d+$/.test(s)) s = s.replace(',','.');                     // 0,84
    return /^-?(\d+\.?\d*|\.\d+)$/.test(s) ? Number(s) : NaN };
  const p = t.split('/');
  const v = p.length === 1 ? uno(p[0]) : p.length === 2 ? uno(p[0])/uno(p[1]) : NaN;
  return Number.isFinite(v) ? {estado:'ok', valor: pct ? v/100 : v} : {estado:'no-se-lee'};
}
```

Acepta `0.84`, `0,84`, `1/2`, `95 %`, `−2`, `1,250` y `1 250`. Debajo de la casilla aparece siempre **"Leí 1250"** antes de comprobar, porque "1,250" es ambiguo y esa línea lo aclara sin una regla que recordar. Si no se entiende: "No pude leer ese número. Prueba con 0.84 o 1/2". No cuenta como error.

La casilla es de texto con `inputmode="decimal"`. En iPhone ese teclado puede no traer el signo menos; hay que probarlo, y por eso va el botón "±" donde la respuesta pueda ser negativa.

### 3.4 Contrato de cada figura

Toda figura declara esto en su archivo de contenido. Si falta un campo, la app no compila esa ficha.

```ts
type Figura = {
  nombre: string;              // "La Ciudad"
  quePasa: (e: Estado) => string;   // frase que cambia: "100 hogares elegidos; su promedio es 22.4 soles"
  datos?: (e: Estado) => Tabla;     // la misma información en filas, detrás de "Ver los números"
  mandos: Mando[];             // todo lo que se arrastra tiene aquí su botón, regla o casilla
  vistas?: Vista[];            // solo 3D: de frente, en diagonal, desde arriba
  quieta: Estado;              // cómo se ve sin movimiento, al imprimir y en teléfono
}
```

`quePasa` se anuncia medio segundo después del último cambio. Hoy, al mover una regla, se anuncia cada paso.

### 3.5 Una fórmula completa

> **Error estándar de la media**
>
> EE(ȳ) = √( (1 − n/N) · S² / n )
>
> **En palabras.** Toma cuánto varían los hogares entre sí, repártelo entre los que entrevistaste y descuenta la parte de la ciudad que ya conoces. La raíz lo devuelve a soles.
>
> **Toca una parte:** `n: tu muestra` `S: cuánto varían` `1 − n/N: los que faltan`
>
> **Con tus números:** 1 − 100/900 es 0.89. Multiplicado por 81.4 y dividido entre 100 da 0.72. Su raíz es **0.85 soles**.

(Los números son de La Ciudad de la maqueta: S² = 81.4. El plan define otra ciudad y sus valores cambian.)

### 3.6 Estados vacíos, de espera y de error

Un estado vacío tiene que decir qué pasa, enseñar algo y dar un paso para seguir ([NN/g](https://nngroup.com/articles/empty-state-interface-design)).

| Situación | Texto | Botón |
|---|---|---|
| Primera vez, sin avance | "Todavía no empiezas ningún capítulo. El primero parte de cuatro casas y termina en tus encuestas." | Empezar el capítulo 1 |
| Búsqueda sin resultados | "No encontré "estimacion puntual". Lo más parecido: Estimador insesgado y Error estándar." | Ver el índice |
| Concepto que existe, sin ficha | "Covarianza todavía no tiene ficha. Aquí está su definición, y se explica en el capítulo 3." | Leer la definición |
| Capítulo aún no escrito | "Este capítulo no está escrito. Mientras tanto, dónde leerlo:" y las referencias | Volver al temario |
| Repaso sin nada pendiente | "Hoy no toca repasar nada." | Abrir una ficha al azar |
| Figura que no carga | "La figura no se pudo dibujar. El resultado es este:" y la frase de `quePasa` con su tabla | Probar de nuevo |
| Sin conexión | Nada, si todo está guardado en el aparato. Solo se avisa en un enlace externo: "Este video necesita internet." | |
| No se pudo guardar | "Tu avance de hoy no se guardó en este aparato. Descarga una copia para no perderlo." | Guardar una copia |
| Cuenta que demora más de un segundo | "Sorteando 5000 muestras…" con el número que avanza | Detener |

### 3.7 Lista de comprobación para cada pantalla nueva

Una pantalla no está terminada hasta pasar las cinco partes.

**Leer**
1. La línea típica tiene entre 55 y 70 caracteres en Mac y iPad.
2. Nada baja de 14 px, tampoco los rótulos dentro de una figura en un teléfono de 390 px.
3. Con aumento de 200 % no se pierde nada. A 320 px de ancho no hay que deslizar de lado, salvo dentro de una fórmula, una tabla o el código.
4. Un solo título principal, y los demás bajan de nivel de uno en uno.

**Ver**

5. Texto con contraste de 4.5 o más, y trazos y formas que informan con 3 o más, en claro y en oscuro.
6. Lo que dice el color también lo dice la forma, un borde o un rótulo. Prueba rápida: captura en escala de grises.
7. En oscuro, ninguna zona amarilla va de borde a borde.

**Mover**

8. Todo lo que se arrastra se puede hacer también con un toque.
9. Se recorre entera con Tab, el foco siempre se ve y ninguna barra lo tapa.
10. Los controles miden 44 px o más en iPad y teléfono.
11. Se puede bajar la página con el dedo encima de una figura.
12. Con "reducir movimiento" se llega directo al resultado. Nada se mueve solo por más de 5 segundos.

**Entender**

13. Cada figura dice en una frase qué cambió, y ofrece los números.
14. Cada fórmula tiene su frase "En palabras" y su versión partida para pantallas angostas.
15. Cada casilla tiene un rótulo visible y muestra cómo leyó el número.
16. Los avisos de acierto, error y resultados se anuncian sin mover el foco.

**Resistir**

17. Tiene escritos sus estados: vacío, sin resultados, en espera y con error.
18. Al salir y volver, sigue donde estaba.
19. Funciona sin conexión y se imprime en una hoja legible.
20. Se abrió de verdad en Safari de Mac, en el iPad en vertical y horizontal, y en un teléfono.

Los puntos 4, 5 (texto), 9 en parte y 16 en parte se pueden automatizar con axe dentro de las pruebas del proyecto. El resto hay que mirarlo: unos diez minutos por pantalla.

---

## 4. Lo que conviene descartar

- **Un cuaderno de lápiz dentro de la app.** Es caro, frágil en Safari y no hay evidencia de que enseñe más. Papel, o la ficha impresa en PDF y anotada en el iPad.
- **Reconocer matemática escrita a mano.** Por lo mismo, y porque un error de lectura se siente como un error propio.
- **Un editor de fórmulas en la primera versión.** Casi todo el temario se comprueba con números, opciones o una figura. Si el capítulo 7 pide escribir derivadas, se prueba MathLive solo ahí.
- **Achicar fórmulas para que quepan.**
- **Una app aparte para iPhone.** La misma página, con menos cosas.
- **Pantalla completa para las figuras 3D en teléfono, con gestos de dos dedos.** Compite con el gesto de volver y nadie los descubre.
- **Un "modo accesible" separado.** Son los mismos mandos para todos. Dos versiones se desincronizan.
- **Letra especial para dislexia.** No la investigué y él no la pidió. Con tamaño y tema ajustables alcanza.
- **Bajar el tono del amarillo en oscuro.** Rompe el contraste de las figuras (sección 2.3).
- **Poner el contraste AAA como meta general.** Se cumple solo en el texto principal; exigirlo al rojo y al azul obligaría a cambiar la paleta que le gusta.

---

## 5. Lo que no pude comprobar y lo que decide Gonzalo

**Sin comprobar.**

- **La maqueta en un navegador real.** No vi el dibujo, el arrastre, la fluidez de La Ciudad (unas 2700 caras por cuadro), el foco sobre las figuras en Safari ni el modo oscuro. Los tamaños en teléfono son cálculos.
- **Lectores de pantalla.** Nada se escuchó con VoiceOver. La voz en español la generó un programa, no un iPhone.
- **El teclado del iPhone.** Que falte el signo menos es algo conocido por fuentes que no llegué a leer.
- **El teclado en pantalla con barras fijas.** Hay una falla abierta de Safari que deja una franja vacía abajo ([WebKit 292603](https://bugs.webkit.org/show_bug.cgi?id=292603)). Hay que mirarlo con el buscador abierto.
- **El amarillo de noche.** Lo del deslumbramiento lo infiero de los números.
- **El estudio original de Dyson y Haselgrove (2001)** y los de Piepenbrock sobre claro y oscuro: los leí a través de revisiones.
- Las fuentes se leyeron con una herramienta que resume cada página, y algunas largas no llegaron completas (Delgado y Salmerón, al 90 %).

**Prueba de diez minutos que resuelve casi todo.** Con la maqueta abierta en la Mac, el iPad y el teléfono:

1. Girar La Ciudad con el dedo e intentar bajar la página desde encima de ella.
2. Recorrer el capítulo 1 solo con Tab.
3. Ir a una ficha y volver: ¿sigue donde estaba?
4. Ponerla en oscuro, de noche, y mirar una escena amarilla.
5. Leer dos secciones seguidas en el iPad en vertical. ¿Cansa el ancho?

**Lo que decide él.**

- ¿El teléfono entra en la primera versión, solo para buscar y repasar, o se deja para después? Yo lo dejaría para después: basta con que no se rompa.
- ¿Va a estudiar de noche? Si es así, el modo oscuro con escenas más chicas sube de prioridad.
- ¿Tiene iPad con lápiz y lo usaría para resolver? Si es así, la ficha imprimible va antes que cualquier otra cosa de iPad.
