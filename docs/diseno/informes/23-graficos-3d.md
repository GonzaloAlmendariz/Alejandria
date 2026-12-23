# 23. Gráficos, animaciones y modelos 3D

Investigación del 22 de diciembre de 2026 (hora de Lima). Acompaña una lámina con seis bocetos calculados: `23-graficos-3d-bocetos.png`, en esta misma carpeta.

**En una frase:** el 3D sirve cuando la forma es el concepto (una sombra, un valle, un cubo que se aplasta) y estorba cuando hay que leer una cantidad. De los quince capítulos, seis lo necesitan. Los otros nueve se explican mejor en plano.

Marcas de evidencia: **[C]** comprobado en la fuente enlazada o con código propio. **[I]** inferencia mía a partir de eso.

---

## 1. Lo que cambiaría en la propuesta, por impacto

### 1. Los mismos tres hogares, vistos de tres maneras (caps. 6, 7 y 8)
**Cambio.** Un solo conjunto de datos mínimo recorre los capítulos donde se juntan álgebra, cálculo y regresión. Tres hogares con x = 1, 2, 3 e y = 2, 1, 6.
- **Cap. 8, la recta:** tres puntos y tres cuadrados de error, en 2D.
- **Cap. 7, el error:** una parábola cuyo fondo es la mejor pendiente, en 2D.
- **Cap. 6, la sombra:** la columna y cae sobre el piso que forman las columnas 1 y x, en 3D.

**Por qué.** El plan ya dice que la regresión es el cruce de todo, pero hoy no hay una figura que lo muestre. Con tres personas, una columna de datos es literalmente una flecha en tres dimensiones, así que el 3D aquí no es adorno. Los números salen enteros: recta −1 + 2x, ajustes 1, 3, 5 y residuos 1, −2, 1 **[C, código]**. En el cap. 12, los mismos datos dan el cuenco del error cuando intercepto y pendiente se mueven a la vez.
**Esfuerzo:** medio.

### 2. La Ciudad se abre desde arriba y puede acostarse (caps. 1, 2, 4 y 13)
**Cambio.** Tres vistas en botones: **Desde arriba**, **En relieve** y **Acostada** (cada hogar se vuelve un punto y cae en una recta de gasto). Se abre desde arriba cuando la pregunta es quién salió elegido, y en relieve cuando es qué tan distintos son los barrios.

**Por qué.** Medí lo que tapa la vista inicial de la maqueta. Con 100 hogares elegidos al azar, **41 tienen el techo tapado a más de la mitad y 23 no lo muestran nada** **[C, código]**. La figura que debe mostrar la muestra esconde casi la mitad.

| Inclinación de la cámara | Techos tapados a más de la mitad (promedio de 12 giros) | Techos invisibles |
|---|---|---|
| 17° (mínimo de la maqueta) | 60 de 100 | 43 |
| 34° (vista inicial) | 44 | 22 |
| 57° | 21 | 4 |
| 74° (máximo de la maqueta) | 4 | 0 |
| 86° | 0 | 0 |

Subir el tope de la cámara de 74° a 90° y agregar los tres botones basta para la primera etapa. **Acostada** es el puente que falta entre el pueblo en 3D y la montaña en 2D.
**Esfuerzo:** bajo las vistas, medio la versión acostada.

### 3. Primero la apuesta, después el movimiento (todas las figuras principales)
**Cambio.** Cada figura principal tiene un estado **Apuesta**: el lector dibuja o marca lo que cree que pasará, y recién entonces corre la figura, con su apuesta en punteado encima del resultado. En la ficha del error estándar, arrastrar los bordes de la montaña que espera para n = 400.

**Por qué.** Es lo mejor respaldado de este informe. En un curso con simulaciones de distribuciones muestrales, el mismo programa llevó el razonamiento correcto de 22 % a 49 % sin predicción, y de 16 % a 72 % cuando primero predecían y luego comparaban **[C]** ([Chance, Garfield y delMas](https://files.eric.ed.gov/fulltext/ED474052.pdf)). Una tercera versión, más larga y con menos preguntas de predicción, quedó cerca de 60 %. Son grupos distintos, no un experimento con sorteo, así que muestra la dirección y no el tamaño exacto. Un experimento controlado posterior encontró mejor recuerdo y comprensión al dibujar la propia predicción **[C]** ([Kim, Reinecke y Hullman](https://idl.uw.edu/papers/explaining-the-gap)).
**Esfuerzo:** medio la primera vez, bajo después.

### 4. Empezar sin Three.js, con un motor propio pequeño
**Cambio en Tecnología.** Donde el plan dice «Three.js con React Three Fiber», poner: «proyección propia en SVG y canvas; Three.js entra solo si una figura cumple el criterio de entrada».

**Criterio de entrada**, basta uno:
- La figura tiene superficies que se atraviesan.
- La figura pasa de unas 3000 caras.
- Girarla en la Mac o el iPad de Gonzalo toma más de 16 ms por cuadro, medido ahí.

**Por qué.** La maqueta que le gusta «muchísimo» ya funciona así. Las seis figuras 3D de este informe son flechas, planos, cajas, puntos y una superficie suave, y se resuelven dibujando de atrás hacia adelante. Lo comprobé en los bocetos de la ciudad, la sombra y el valle; las otras tres las infiero. El núcleo que propongo pesa 0.7 kB comprimido; React Three Fiber suma 255 kB **[C, medido]**. El peso no es el motivo principal, porque una app personal lo descarga una vez. Lo que pesa más es el estilo **[I]**: líneas de grosor exacto, planos lisos, letra nítida y los mismos colores que la fórmula, sin pelear con luces ni materiales. Además se puede probar sin tarjeta gráfica.
**Costo:** el orden de las caras es responsabilidad nuestra. **Esfuerzo:** bajo.

### 5. Resolver el choque del rojo y el azul
**Cambio en la Guía visual.** Hoy rojo es a la vez «valor real» y «primera columna», y azul es «estimación» y «segunda columna». En los caps. 1 a 5 no se cruzan. En el 6 y el 8 sí, porque ahí las columnas de la matriz son datos y el resultado es una estimación. Regla: **si hay datos, manda el código de estadística.**

| Pieza en caps. 6, 8, 12, 14 y 15 | Color |
|---|---|
| Datos observados, y | tinta |
| Columnas de datos: 1, x | tinta, trazo más delgado y rótulo |
| Ajuste, sombra, estimación | azul |
| Valor real, cuando la simulación lo conoce | rojo |
| Residuo | tinta punteada |

Rojo, azul y tinta por columna quedan solo para matrices sin datos (cap. 5 y la parte de álgebra del 6 y el 14).
**Esfuerzo:** bajo ahora, alto si se descubre con ocho capítulos hechos.

### 6. Un botón por cada gesto
**Cambio.** El arrastre hacia los lados gira; el dedo hacia arriba o abajo sigue moviendo la página; la inclinación y las vistas van en botones; la rueda del mouse nunca acerca. La maqueta ya respeta el desplazamiento de la página. Le falta otra manera de inclinar: en iPad, un gesto que empieza vertical lo toma el navegador y la figura recibe una cancelación, así que **mirar desde arriba con el dedo es difícil o imposible** **[I, del código de la maqueta y de [MDN](https://developer.mozilla.org/Web/CSS/touch-action)]**.
**Esfuerzo:** bajo.

### 7. Barajar a los vecinos (cap. 2)
**Cambio.** Figura principal del capítulo: un mando mezcla los hogares entre manzanas sin cambiar el gasto de nadie. La ciudad tiene los mismos 900 números y la misma varianza, pero cambia cuánto se parecen los vecinos. Las 100 entrevistas en cuatro manzanas pasan de valer 6 a valer 100 **[C, código]**.
**Por qué.** El efecto de diseño deja de ser una fórmula: se ve que el problema es la vecindad y no el tamaño. Toca directamente el muestreo en aulas que Gonzalo ya hizo.
**Esfuerzo:** medio.

---

## 2. Hallazgos con su evidencia

### Cuándo ayuda el 3D y cuándo estorba

- **Forma sí, medida no.** Con mapas de terreno, la vista 3D fue más rápida para reconocer la forma. Para decidir cuál de dos puntos está más alto, el mapa plano fue más exacto que ambas vistas 3D **[C]** ([St. John, Oonk y Cowen, 2000](https://apps.dtic.mil/sti/pdfs/ADA374709.pdf)).
- **Lo mejor suele ser combinar.** Las pantallas que unen 2D y 3D igualaron o superaron a las de solo 2D en orientación y posición precisas **[C]** ([Tory y otros, 2004](https://eprints.cs.univie.ac.at/5023/1/2004_-_combining_2D_and_3D.pdf)). De ahí sale la regla «el valle con su mapa al lado».
- **Para datos abstractos hay que justificarlo.** Lo que está adelante tapa, la perspectiva deforma los tamaños y el texto inclinado se lee mal **[C]** ([reglas de Tamara Munzner](https://cs.ubc.ca/~tmm/talks/vad/VAD-rules.pdf)).
- **Las nubes de puntos en 3D casi nunca ayudan a separar grupos.** Dos evaluadores juzgaron 816 gráficos: el 3D interactivo «rara vez ayuda y a menudo perjudica» **[C]** ([Sedlmair, Munzner y Tory, 2013](https://eprints.cs.univie.ac.at/3992)). El cap. 14 usa una nube en 3D para enseñar qué es una sombra, no para buscar grupos.
- **El daño de las barras con volumen es real pero moderado.** Bajan la exactitud, y ese efecto se achica tras una pausa breve. Los elementos vecinos distorsionan cerca de diez veces más **[C]** ([Zacks y otros, 1998](https://profiles.wustl.edu/en/publications/reading-bar-graphs-effects-of-extraneous-depth-cues-and-graphical/)). La Ciudad en relieve no es un error, pero el gasto exacto se lee en otra parte.

### Girar el modelo: evidencia mezclada

| Estudio | Qué comparó | Resultado |
|---|---|---|
| [Jang, Vitale, Jyung y Black](https://www.tc.columbia.edu/faculty/jbb21/faculty-profile/files/JangVitaleBlack-Virtual-CAE.pdf), 76 estudiantes | Girar uno mismo o ver la grabación | Girar: 72.5 contra 60.8. Ayudó más a quienes tienen menos habilidad espacial |
| [Levinson y otros, 2007](https://experts.mcmaster.ca/scholarly-works/623231) | Vistas clave o muchas vistas; control propio o del programa | Lo mejor: vistas clave conducidas por el programa. Muchas vistas perjudicaron a quienes tienen menos habilidad espacial |
| [Van Leeuwen y otros, 2023](https://www.mdpi.com/2227-7102/13/10/992), 69 analizados | Modelo interactivo en 2D o en 3D | Sin diferencia en promedio (2.7 puntos, no significativa). En 3D, quienes tienen baja habilidad espacial quedaron 14.5 puntos por debajo de quienes la tienen alta |

Los tres son de anatomía; no encontré un ensayo equivalente con regresión o matrices. Lo que sí coincide con los tres es una solución intermedia **[I]**: **pocas vistas con nombre, giro libre y un botón para volver.** Un detalle útil: quienes aprendieron más volvían a una posición de referencia, se detenían y movían el modelo apenas unos grados **[C]** ([informe previo del mismo experimento](https://escholarship.org/content/qt2j52309r/qt2j52309r.pdf)).

### Animación: menos de lo que uno cree

- El metaanálisis de Berney y Bétrancourt (61 estudios, 140 comparaciones) da un efecto pequeño a favor de animar: g = 0.23. En 59 % de las comparaciones no hubo diferencia. **En matemática el efecto fue −0.07, no significativo**, con 11 comparaciones **[C]** ([texto](https://access.archive-ouverte.unige.ch/access/metadata/75bf6876-cb91-4e2c-8ac6-9d0767449449/download)).
- La animación falla cuando es demasiado compleja o rápida para percibirla, o cuando su forma no corresponde al concepto **[C]** ([Tversky, Morrison y Bétrancourt, 2002](https://www.uky.edu/~gmswan3/575/Tversky_2002.pdf)).
- Donde sí funciona es al pasar de un gráfico a otro sin perder de vista cada elemento: menos error al seguir objetos en todas las condiciones probadas. Alrededor de un segundo por etapa, arranque y frenado suaves, pocas etapas y sin cambiar la escala a la vez **[C]** ([Heer y Robertson, 2007](https://homes.cs.washington.edu/~jheer/files/2007-AnimatedTrans-InfoVis.pdf)). Los 1.1 segundos de la maqueta están bien.
- Para comparar dos cosas inciertas, mostrar resultados posibles uno tras otro, cada 0.4 segundos, bajó el error al estimar «qué tan seguido B supera a A» a entre 0.09 y 0.13, contra 0.35 o más con barras de error o violines. Para leer un solo promedio fue peor **[C]** ([Hullman, Resnick y Adar, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4646698)). Sirve en los caps. 3 y 4, no en el 1.

**Regla que propongo [I].** Se anima solo por tres razones: llevar un objeto de una vista a otra, mostrar una operación (sortear, proyectar, aplastar) o mostrar el azar. Y toda animación tiene una regla de avance para detenerla y retroceder.

### Explicaciones interactivas

- **Guiar sin que se note.** Las simulaciones de PhET usan pocos mandos con una o dos palabras, arrancan quietas y con valores intermedios, limitan los rangos, responden al instante y tienen botón de reinicio **[C]** ([Podolefsky, Moore y Perkins](https://arxiv.org/pdf/1306.6544v1)).
- **El ejemplo se teje con el texto.** Bret Victor advierte que un juguete suelto que deja al lector solo no es una explicación **[C]** ([Explorable Explanations](https://worrydream.com/ExplorableExplanations/)).
- **Quieta también tiene que servir.** Solo una parte de los lectores mueve las figuras, y la evidencia sobre artículos interactivos sigue siendo escasa **[C]** ([Hohman y otros, 2020](https://distill.pub/2020/communicating-with-interactive-articles/)).
- **Detalles que importan:** el control lleva el color de lo que mueve, el objeto no salta al agarrarlo, la zona de toque es más grande que el dibujo y los mandos van debajo para que la mano no tape **[C]** ([Red Blob Games](https://www.redblobgames.com/making-of/little-things/)).
- **Cifras demasiado buenas.** Un metaanálisis de geometría dinámica reporta un efecto de 1.07 **[C]** ([50 artículos](https://online-journals.org/index.php/i-jim/article/view/18853)). No lo usaría como promesa: contrasta con los efectos pequeños de arriba y no pude revisar la calidad de los estudios.

### Gestos y teclado

| Acción | Mouse o trackpad | Dedo | Teclado | Botón, siempre |
|---|---|---|---|---|
| Girar | arrastrar a los lados | arrastrar a los lados | ← → de 5° | Girar a la izquierda, a la derecha |
| Inclinar | arrastrar arriba o abajo | con las vistas | ↑ ↓ de 5° | Desde arriba, En relieve |
| Ir a una vista | botón | botón | 1, 2, 3 | nombres de las vistas |
| Volver al inicio | botón | botón | Inicio | Volver |
| Mover un punto | arrastrar el punto | arrastrar el punto | flechas; con Mayúsculas, paso grande | campo con el número |
| Correr un sorteo | botón | botón | Intro | Sortear |
| Desplazar la página | rueda, siempre | dedo vertical, siempre | normal | |

- Todo lo que se hace arrastrando debe poder hacerse con toques simples. **El teclado no basta** para cumplirlo **[C]** ([WCAG 2.5.7](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements)).
- Cada figura es una sola parada del tabulador y adentro se usan flechas; el foco siempre se ve **[C]** ([guía del W3C](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface)). Excepción práctica: si hay dos o tres puntos que mover, cada uno es una parada.
- El control de cámara estándar de Three.js no trae esto resuelto. En la versión 0.188, `OrbitControls` pone `touch-action: none` sobre la figura, captura la rueda y usa las flechas para desplazar; girar con teclado exige Ctrl o Mayúsculas **[C, leído en su código]**. Con ese control sin ajustar, el dedo quedaría atrapado en la figura.

### Librerías

Peso medido el 22 de diciembre: paquete de npm, un uso mínimo empaquetado con esbuild y comprimido con gzip. Licencia leída en el paquete o en su página.

| Librería | Versión | Licencia | Peso | Veredicto |
|---|---|---|---|---|
| Núcleo propio (sección 3) | | tuya | 0.7 kB | **Usar** |
| [KaTeX](https://katex.org/docs/options) | 0.19.1 | MIT | 78 kB, más 25 kB de CSS sin comprimir y letras | **Usar** |
| d3-scale y d3-shape | 4.0.3 y 3.2.1 | ISC | 15 kB | **Usar** para escalas y curvas |
| Three.js solo | 0.188.0 | MIT | 137 kB | En reserva |
| Three.js + React Three Fiber | 9.8.2 | MIT | 255 kB sin React | En reserva |
| Lo anterior + drei | 10.7.9 | MIT | 270 kB sin React | No |
| [Mafs](https://mafs.pages.dev/guides/interaction/movable-points) | 0.21.0 | MIT | 97 kB sin React | Copiar ideas, no el paquete |
| JSXGraph | 1.14.4 | MIT o LGPL | 259 kB | No |
| Observable Plot | 0.6.19 | ISC | 96 kB | Para explorar datos, no para fichas |
| Motion, versión mini | 15.0.3 | MIT | 3 kB | Opcional |
| Anime.js | 5.1.0 | MIT | 15 kB | No hace falta |
| [GSAP](https://gsap.com/community/standard-license/) | 3.15.1 | Propia de Webflow, gratis | 28 kB | No: no es código abierto y no hace falta |
| [GeoGebra](https://geogebra.org/license) | | Solo uso no comercial, con crédito | no medido | Enlazar, no incrustar |
| [Desmos](https://www.desmos.com/api/3d) | | Pide clave propia | no medido | Enlazar, no incrustar |

- **Fórmulas ligadas a la figura:** KaTeX permite marcar cada símbolo con `\htmlData`. Lo probé con la fórmula del error estándar: cada símbolo sale con su etiqueta y la versión para lectores de pantalla se conserva **[C, código]**. Hay que autorizar solo ese comando, no todos.
- **Mafs** tiene buenas ideas: puntos que se mueven con teclado y restricciones de movimiento. Khan Academy rehízo sus gráficos con él por accesibilidad **[C]** ([Khan Academy](https://blog.khanacademy.org/rebuilding-graphs-for-accessibility-inside-khan-academys-inclusive-designrebuilding-graphs-for-accessibility-inside-khan-academys-inclusive-design/)). Pero su última actualización en npm es de marzo de 2025 y es solo 2D **[C]**.
- **Si algún día entra Three.js:** dibujar solo cuando algo cambia y juntar las 900 columnas en una sola orden de dibujo. Su guía pide unos cientos de órdenes y nunca más de mil **[C]** ([React Three Fiber](https://r3f.docs.pmnd.rs/advanced/scaling-performance)).

### Rendimiento de La Ciudad

Repetí el dibujo de la maqueta (900 hogares, 2700 caras) fuera del navegador, pintando con el procesador y sin tarjeta gráfica. Es un caso desfavorable.

| Tamaño, a doble resolución | Solo calcular | Calcular y pintar | Sin contornos |
|---|---|---|---|
| Teléfono, 390 × 273 | 0.6 ms | 27 ms | 13 ms |
| Mac, 720 × 504 | 0.4 ms | 39 ms | 15 ms |

Para verse fluido hay que bajar de 16 ms. Calcular casi no cuesta; lo caro son los contornos **[C, código]**. **Solución:** mientras se gira, sin contornos; al soltar, el dibujo completo. Falta medirlo en sus aparatos.

---

## 3. Ejemplos listos para usar

### 3.1 Vocabulario común: once piezas

Toda figura se arma con estas piezas. Si una idea no entra, primero se intenta decir con dos de ellas.

| Pieza | Qué significa siempre | Dónde aparece |
|---|---|---|
| **Punto** | una unidad o el resultado de una muestra | todos |
| **Columna** | un hogar; su altura es una cantidad | 1, 2, 4, 13 |
| **Montaña** | muchos resultados apilados | 1, 3, 4, 13, 15 |
| **Línea roja** | el valor real, que solo la simulación conoce | 1 a 4, 8 a 10, 13 |
| **Cuadrado** | algo elevado al cuadrado; su área se suma | 1, 7, 8 |
| **Loseta** | probabilidad como área | 3, 11 |
| **Red** | un intervalo | 1, 3, 13, 15 |
| **Flecha** | un vector: largo y dirección | 5, 6, 12, 14 |
| **Piso** | un plano: todo lo que se puede combinar | 5, 6, 8 |
| **Sombra** | lo más cercano dentro de un piso o una recta | 6, 8, 14 |
| **Punteado** | lo que no se ve: contrafactual, punto de partida o tu apuesta | todos |

**Gramática del trazo.** Relleno: se observó. Punteado: no se observó. Grueso: lo que la frase de la ficha está nombrando. Delgado: referencia. Nada se distingue solo por el color; siempre hay forma, trazo o rótulo.

### 3.2 La figura principal de cada capítulo

| Cap. | Figura principal | 2D o 3D | Qué se mueve |
|---|---|---|---|
| 1 | **La Ciudad y su montaña** | 3D + 2D | tamaño de muestra |
| 2 | **Barajar a los vecinos** | 2D desde arriba, 3D opcional | cuánto se mezclan las manzanas |
| 3 | **Mil personas en losetas** (Bayes) | 2D | qué tan común es, aciertos y falsas alarmas |
| 4 | **Los dos mundos** | 2D | quién recibe el programa |
| 5 | **La hoja y el cubo** (ya existe) | 2D + 3D | las flechas |
| 6 | **La sombra** | 3D + números | la flecha y |
| 7 | **La lupa y la bola** | 2D | el acercamiento; la pendiente |
| 8 | **La recta y sus cuadrados**; **Mirar de frente** (informe 08) | 2D; 3D para la variable omitida | la recta; el punto de vista |
| 9 | **La línea que no ocurrió** | 2D | la tendencia que se supone |
| 10 | **El corte** | 2D | la ventana alrededor del umbral |
| 11 | **Las tiras** | 2D | número de tiras |
| 12 | **El valle y su mapa** | 3D + 2D | reparto de la muestra entre estratos |
| 13 | **La montaña que pasa por una curva** | 2D | el ancho de la montaña |
| 14 | **La sombra más ancha** | 3D + 2D | desde dónde se ilumina la nube |
| 15 | **¿Qué valor explica mejor estos datos?** | 2D | el parámetro |

3D necesario: 1, 5, 6, 12 y 14; en el 8, para la variable omitida. En el 2 es una vista opcional, y ahí o en el 6 cabe el cubo de las muestras (informe 09).

### 3.3 Estados comunes de una figura

```
quieta ──► apuesta ──► corre ──► compara ──► libre
  ▲                                            │
  └──────────────── Volver ◄───────────────────┘
```

- **Quieta:** se entiende sin tocar nada. Es también la versión impresa.
- **Apuesta:** solo se mueve la marca punteada. En modo Consultar este estado se salta.
- **Corre:** la animación, con regla de avance. Con «reducir movimiento», va directo al final.
- **Compara:** la apuesta y el resultado juntos, con una frase que dice la diferencia.
- **Libre:** todos los mandos habilitados.

Cada figura guarda su semilla, su estado y sus mandos en la dirección de la página, para volver al mismo sorteo.

```ts
type Figura = {
  id: string;                      // "cap02-barajar"
  semilla: number;
  mandos: { id: string; rotulo: string; min: number; max: number; paso: number; valor: number }[]; // tres como máximo
  vistas?: { nombre: string; y: number; p: number }[];       // la primera es la inicial
  estado: "quieta" | "apuesta" | "corre" | "compara" | "libre";
  calcula(mandos: Record<string, number>, semilla: number): Resultado; // sin dibujo: se prueba contra R
  frase(r: Resultado): string;     // lo que cambió, en una oración; también la lee el lector de pantalla
  simbolos: Record<string, string>;// símbolo de la fórmula → parte de la figura
};
```

Separar `calcula` del dibujo permite que el script de R de cada capítulo revise los mismos números que ve el lector.

### 3.4 Siete figuras especificadas

Los números salen de código que corrí. Los de La Ciudad usan los datos de la maqueta, que difieren de los del plan; hay que elegir un solo juego antes de escribir textos.

#### A. La Ciudad en tres vistas (cap. 1)
- **Idea:** la muestra está repartida en un lugar, y su promedio cae en una montaña.
- **Vistas:** Desde arriba (90°, el área de cada techo es el gasto). En relieve (34°). Acostada: cada hogar baja a una recta de 3 a 43 soles y se apila; la pila más alta tiene 45 hogares si cada columna es de un sol.
- **Mandos:** hogares por muestra (25, 100, 400); Sortear uno; Sortear 200.
- **Apuesta:** dos asas que marcan entre qué valores crees que caerán casi todos los promedios.
- **Animación:** al acostarse, 1 segundo para volver a la vista de arriba y 1 segundo para caer. Los elegidos conservan la tinta.
- **Frase:** «Con 100 hogares, el promedio suele alejarse 0.85 soles del real».
- **Comprobar:** error estándar 0.851 con n = 100.
- **Error que evita:** creer que más sorteos angostan la montaña.

#### B. Barajar a los vecinos (cap. 2)
- **Idea:** encuestar manzanas enteras sale caro en precisión solo si los vecinos se parecen.
- **Dibujo:** la ciudad desde arriba, con cuatro manzanas en tinta. Al lado, dos montañas con la misma escala: 100 hogares sueltos y 100 en cuatro manzanas.
- **Mandos:** cuánto se mezclan (0 a 100 %); Sortear otras manzanas.
- **Apuesta:** «¿Cuántas entrevistas al azar valen estas 100?», con un número.
- **Animación:** los hogares sorteados cambian de sitio en línea recta, 1 segundo. Nadie cambia de tamaño.

| Hogares mezclados | Correlación intraclase | Error estándar | Efecto de diseño | Valen como |
|---|---|---|---|---|
| 0 % | 0.77 | 3.80 | 19.9 | 6 |
| 25 % | 0.43 | 2.91 | 11.7 | 10 |
| 50 % | 0.19 | 2.04 | 5.7 | 19 |
| 75 % | 0.05 | 1.26 | 2.2 | 48 |
| 100 % | 0.00 | 0.84 | 1.0 | 101 |

Promedio de 400 mezclas por fila. En «Valen como», 101 es azar de la simulación y debe mostrarse como «unas 100». El efecto de diseño sale de la varianza exacta de cada ciudad; la fórmula 1 + (m − 1)ρ da casi lo mismo (19.4 en la primera fila).
- **Símbolos:** ρ enciende el parecido dentro de una manzana; m, sus 25 hogares; 1 + (m − 1)ρ, el ancho de la montaña.
- **Aviso en la ficha:** con 0.77 esta ciudad exagera a propósito. En una encuesta real suele ser mucho menor.

#### C. Los dos mundos (cap. 4)
- **Idea:** cada hogar tiene dos resultados posibles y solo se ve uno.
- **Dibujo:** ocho hogares en dos filas. Arriba, con programa; abajo, sin programa. Relleno lo que se vio, punteado lo que no.
- **Datos:** sin programa 4, 6, 8, 10, 12, 14, 16, 18. El programa suma 2 a los cuatro primeros y 4 a los demás. Efecto promedio: 3.
- **Mandos:** Elegir a mano; Que se inscriban los de más ingresos; Sortear.
- **Apuesta:** cuánto dirá la comparación si se inscriben los cuatro de más ingresos.
- **Frase con inscripción:** «La comparación dice 12. De esos, 4 son del programa y 8 ya estaban ahí».
- **Frase con sorteo:** «En los 70 sorteos posibles, la comparación promedia 3, el efecto real. Uno solo puede salir entre −6 y 12».
- **Comprobar:** 70 sorteos, promedio 3, error estándar 3.80. En 17 de 70 la diferencia sale cero o negativa, aunque el programa ayuda a todos.
- **Botón «Ver lo que nadie ve»:** rellena lo punteado. Solo en Libre.

#### D. La sombra (cap. 6; vuelve en el 8)
- **Idea:** el ajuste de una regresión es la sombra de los datos sobre un piso.
- **Dibujo en 3D:** cada persona es un eje. La flecha y = (2, 1, 6) en tinta. El piso lo forman las columnas 1 = (1, 1, 1) y x = (1, 2, 3). La sombra (1, 3, 5) en azul y el residuo (1, −2, 1) en punteado.
- **Vistas:** **El piso abajo**, la inicial: la cámara se orienta con el piso horizontal y el residuo cae a plomo. **De canto:** el piso se ve como línea y el ángulo recto queda a la vista. **Los tres ejes:** la orientación original, una persona por eje.
- **Mandos:** mover la punta de y, o escribir sus tres números; un punto libre sobre el piso.
- **Apuesta:** poner el punto libre donde crees que está el lugar del piso más cercano a y.
- **Estados especiales:** si y cae en el piso, el residuo desaparece: «la recta pasa por los tres puntos». Si x se vuelve múltiplo de 1, el piso se aplasta en una línea: «las dos columnas dicen lo mismo».
- **Comprobar:** 41 = 35 + 6 en largos al cuadrado. Alrededor del promedio, 14 = 8 + 6, y de ahí R² = 0.57. El residuo por cada columna da 0.
- **Enlace:** el botón «Verlo como recta» lleva los mismos tres números al cap. 8.

#### E. La lupa y la bola (cap. 7)
- **Idea:** de cerca, una curva parece recta. En el fondo del valle, esa recta es horizontal.
- **Dibujo en 2D:** la curva del error según la pendiente, 6 + 2(b − 2)², con los mismos tres hogares. Una lupa circular sobre un punto. Al costado, la recta y sus tres cuadrados.
- **Mandos:** la pendiente b (−1 a 5); el acercamiento (1, 10 y 100 veces).
- **Apuesta:** poner la bola donde crees que el error es menor, mirando solo la recta.
- **Frase:** «Con pendiente 1, el error es 8 y todavía baja: conviene más pendiente».
- **Comprobar:** pendientes 0, 1, 2 y 3 dan errores 14, 8, 6 y 8. La derivada es 4(b − 2). La recta pasa siempre por el promedio (2, 3); hay que decirlo, porque el intercepto se ajusta solo.
- **Por qué no en 3D:** hay una sola cosa que mover. El cuenco con dos llega en el 12.

#### F. El valle y su mapa (cap. 12; se cita desde el 2)
- **Idea:** el mejor reparto está donde la línea del presupuesto apenas roza una curva del mapa.
- **Situación:** 100 entrevistas entre dos estratos. El primero es 60 % de la población y es parejo (desviación 5). El segundo es 40 % y es disparejo (desviación 15).
- **Dibujo:** a la izquierda, el valle en 3D: la altura es la varianza del promedio. A la derecha, su mapa de curvas. La línea del presupuesto en tinta gruesa y el punto elegido en ambos.
- **Mandos:** mover el punto por la línea del presupuesto; la desviación de cada estrato.
- **Apuesta:** marcar el reparto antes de ver las curvas.
- **Animación:** el valle se inclina hasta verse desde arriba y se convierte en el mapa, 1.2 segundos.

| Reparto | Varianza |
|---|---|
| 60 y 40, proporcional | 1.05 |
| 50 y 50 | 0.90 |
| 33 y 67, el mejor | 0.81 |

- **Flechas de subida más rápida:** en 60 y 40, una entrevista más en el segundo estrato baja la varianza nueve veces más que una en el primero. En el óptimo, las dos bajan lo mismo. Eso es el multiplicador de Lagrange dicho en encuestas.
- **Regla de lectura:** los valores se leen en el mapa, nunca en el valle.

#### G. La sombra más ancha (cap. 14)
- **Idea:** componentes principales es buscar desde dónde iluminar una nube para que su sombra pierda lo menos posible.
- **Dibujo:** tres preguntas de una encuesta, 200 personas como puntos en 3D. Una recta que gira y, sobre ella, la sombra de cada punto. Al lado, esa sombra como montaña en 2D.
- **Mandos:** la dirección de la recta (dos ángulos, o tres números que se normalizan); cuánto se parecen las tres preguntas (0 a 0.9).
- **Vistas:** De frente, De costado, La que más muestra.
- **Apuesta:** girar la recta hasta donde creas que la sombra es más ancha.
- **Comprobar**, con la misma correlación entre las tres: 0 da 33 % de la variación, 0.3 da 53 %, 0.6 da 73 % y 0.9 da 93 %. La mejor dirección es (1, 1, 1), es decir, sumarlas por igual.
- **Uso real:** cuándo tiene sentido hacer un índice con varias preguntas. Con correlación 0 el índice no resume nada. Son valores teóricos: con 200 personas simuladas variarán un poco.

**Dos más, en breve.**
- **Mil personas en losetas (cap. 3):** 1000 cuadritos. Si 100 tienen la condición, se detecta a 90 de ellas y hay 90 falsas alarmas entre las otras 900. De cada dos avisos, uno es cierto. Si solo 10 la tienen, acierta 9 de cada 108.
- **La montaña que pasa por una curva (cap. 13):** una montaña de promedios entra por el eje x, rebota en la curva y sale por el eje y. Con promedio 100 y error 10, la recta tangente al logaritmo da 0.100 y la curva 0.101. Con error 30, da 0.300 contra 0.353: ahí se ve hasta dónde alcanza la linealización.

### 3.5 Núcleo de dibujo y gestos

Funciona en canvas y en SVG. Probé la proyección y el orden de las caras en Node; los gestos **no se han probado con dedo ni mouse**.

```js
// cámara sin perspectiva: y = giro, p = inclinación (0 de costado, π/2 desde arriba)
export const camara = (y, p, K, ox, oy) => {
  const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
  return {
    lleva: ([a, b, z]) => [ox + (a*cy - b*sy)*K, oy - (z*cp + (a*sy + b*cy)*sp)*K],
    hondo: ([a, b, z]) => (a*sy + b*cy)*cp - z*sp,   // mayor = más lejos
  };
};
// de atrás hacia adelante
export const ordena = (caras, c) => caras
  .map(f => [f.p.reduce((s, v) => s + c.hondo(v), 0) / f.p.length, f])
  .sort((a, b) => b[0] - a[0]).map(x => x[1]);

export const gestos = (el, cam, pinta, { vistas, min = .3, max = Math.PI/2 }) => {
  let u = null, pend = 0;
  const pide = () => { pend ||= requestAnimationFrame(() => { pend = 0; pinta({ girando: !!u }); }); };
  const lim = () => { cam.p = Math.max(min, Math.min(max, cam.p)); };
  el.style.touchAction = 'pan-y';                     // el dedo vertical sigue moviendo la página
  el.addEventListener('pointerdown', e => { if (e.button) return; u = [e.clientX, e.clientY]; el.setPointerCapture(e.pointerId); });
  el.addEventListener('pointermove', e => {
    if (!u) return;
    cam.y += (e.clientX - u[0]) * .008;
    if (e.pointerType !== 'touch') cam.p += (e.clientY - u[1]) * .006;  // con el dedo, inclinar va en botones
    u = [e.clientX, e.clientY]; lim(); pide();
  });
  for (const k of ['pointerup', 'pointercancel']) el.addEventListener(k, () => { u = null; pide(); }); // repinta con contornos
  el.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-.09, 0], ArrowRight: [.09, 0], ArrowUp: [0, .09], ArrowDown: [0, -.09] }[e.key];
    const v = e.key === 'Home' ? vistas[0] : vistas[e.key - 1];
    if (d) { cam.y += d[0]; cam.p += d[1]; } else if (v) { cam.y = v.y; cam.p = v.p; } else return;
    e.preventDefault(); lim(); pide();
  });
};
```

Fórmula con símbolos que encienden la figura:

```js
katex.renderToString(
  String.raw`\sqrt{\htmlData{s=N}{\left(1-\tfrac{n}{N}\right)}\,\htmlData{s=S}{\tfrac{S^2}{n}}}`,
  { trust: c => c.command === '\\htmlData', strict: false });
```

### 3.6 Lista para aprobar una figura
1. Quieta e impresa, se entiende.
2. Tiene tres mandos o menos, y cada mando cambia algo visible al instante.
3. Pide una apuesta antes de mostrar el resultado.
4. Si es 3D, hay una razón que se dice en una frase, y las cantidades se leen en 2D o en números.
5. Se usa completa con toques simples y con teclado, y la página nunca queda atrapada.
6. Dice en una frase qué cambió.
7. `calcula` coincide con R.
8. Gira a menos de 16 ms por cuadro en la Mac y el iPad de Gonzalo.

---

## 4. Lo que conviene descartar

- **Montañas, barras o tortas con volumen.** El volumen no dice nada ahí y baja la exactitud.
- **Acercar con la rueda o con dos dedos.** Atrapa la página. Si algo no se lee, la figura está mal dimensionada.
- **Giro automático.** Mueve todo el tiempo algo que no explica nada. La Ciudad espera quieta.
- **Animaciones al desplazar la página.** El lector pierde el control y volver atrás se vuelve confuso.
- **Perspectiva con punto de fuga en La Ciudad.** Dos hogares iguales se verían de distinto tamaño. La cámara actual está bien.
- **Realidad virtual, lentes o impresión 3D.** Un estudio de cálculo mejoró la visualización espacial con esas herramientas ([255 estudiantes](https://www.frontiersin.org/articles/10.3389/feduc.2024.1229126)), pero dentro de un curso con proyectos, y no aporta a una app de consulta.
- **GeoGebra o Desmos incrustados.** Traen su propio aspecto y dependen de otro servicio. Bien como enlace.
- **drei, GSAP y JSXGraph.** Más peso o condiciones para algo que no se usaría.
- **Un modelo 3D por capítulo «para que todos tengan».** Nueve capítulos quedarían peor explicados.

---

## 5. Qué no se pudo comprobar y qué decide Gonzalo

**No comprobado**
- No probé nada en un navegador real, ni en su Mac o su iPad. Los tiempos son de un procesador de servidor.
- La medida de techos tapados repite el dibujo de la maqueta con un sorteo mío; otro sorteo daría números parecidos, no idénticos.
- Los estudios sobre girar modelos son de anatomía. Trasladarlos a matrices y regresión es inferencia.
- De varios estudios leí la ficha o el resumen, no el artículo completo: Levinson, Zacks, Sedlmair, Kim y el metaanálisis de geometría dinámica.
- Las condiciones de Desmos no cargaron. Solo vi que pide una clave.
- No encontré una prueba de que tres vistas con nombre sean mejores que dos o cuatro.

**Le toca a Gonzalo**
1. **¿Se acepta empezar sin Three.js?** Recomiendo que sí, con el criterio de entrada escrito en el plan.
2. **¿La Ciudad se abre desde arriba o en relieve?** Recomiendo desde arriba en el capítulo y en relieve en la portada del laboratorio, donde importa la primera impresión.
3. **¿Los mismos tres hogares en los caps. 6, 7 y 8?** Recomiendo que sí. Si prefiere un ejemplo de su trabajo, basta cambiar los rótulos y conservar los números.

**Cruces con otros informes** (los que ya estaban en la carpeta al cerrar este)

- **Los tres hogares.** Los informes 08 y 09 llegaron por su cuenta a la misma idea, cada uno con otros números. Conviene elegir un solo juego. Para la figura en 3D importa el ángulo entre los datos y su sombra: si es muy cerrado, las dos flechas se confunden.

| Propuesta | x | y | Recta | Residuos | Ángulo |
|---|---|---|---|---|---|
| Informe 08 | 0, 1, 2 | 1, 2, 6 | 0.5 + 2.5x | 0.5, −1, 0.5 | 11° |
| Informe 09 | 1, 2, 3 | 6, 6, 12 | 2 + 3x | 1, −2, 1 | 10° |
| **Este** | 1, 2, 3 | 2, 1, 6 | −1 + 2x | 1, −2, 1 | **22°** |

  Recomiendo estos números con la situación del 09: tres hogares de 1, 2 y 3 personas y su gasto diario en pasajes. Contra: el intercepto sale negativo y no significa nada, y hay que decirlo.
- **«La sombra» nombra dos figuras distintas.** El informe 08 la usa para la variable omitida: una nube de hogares que, vista de frente, esconde el distrito. Es una muy buena razón para girar, y la tomaría como figura 3D del cap. 8. Le pondría otro nombre, «Mirar de frente», y dejaría «La sombra» para la proyección.
- **El cubo de las muestras,** del informe 09, también justifica el 3D: las esquinas del cubo son las muestras posibles. Cabe en el motor propio, con un cuidado: el plano que corta el cubo hay que dibujarlo como el polígono del corte.
- **Three.js.** El informe 25 llegó a la misma conclusión sobre la etapa 1. Su peso (135 kB) coincide con el mío (137 kB).
- **Color.** El informe 21 detecta el mismo doble uso y propone un rojo más hondo para las figuras. Es compatible con la regla de la recomendación 5; sus tonos mandan. Los bocetos usan los colores de la maqueta actual.
