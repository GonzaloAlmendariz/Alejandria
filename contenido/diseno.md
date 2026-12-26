---
titulo: Guía de diseño
entrada: "Líneas de cartel art déco con notas a lápiz que explican cada parte."
---
## Dos voces
La voz **impresa** es exacta: letra con serifa, líneas rectas, colores planos y formas que se pueden dibujar con regla y compás. La voz **de lápiz** explica: letra a mano, flechas curvas y un marcador amarillo sobre la parte que comenta.

Lo impreso se puede citar en un informe. Lo escrito a lápiz acompaña la lectura y no se cita.

## Color
Un color quiere decir lo mismo en toda la app. Si en una figura algo es azul, es una estimación.

## Retícula
Todo empieza y termina en las mismas dos líneas: la barra, la figura, el texto y las secciones. Solo un fondo de color llega hasta el borde de la ventana.

- **Doce columnas, en tres zonas.** El título ocupa tres, la lectura seis y los apuntes tres. En una ventana angosta todo va en una columna.
- **La lectura mide 592 píxeles,** unos 66 caracteres por renglón, y no se ensancha para llenar la página.
- **La figura decide el alto.** El amarillo mide lo que mide su figura. La fórmula va siempre junto a la idea, a la vista al abrir. Si la figura es alta, a su lado suben la calculadora y las fichas vecinas. Si es baja, van debajo de ella, sobre papel.
- **64 píxeles entre secciones** y entre 16 y 32 dentro de cada una.
- **Los grupos llenan su fila.** Cuatro botones van en dos por dos, y ocho guías en dos filas de cuatro.

## Letras
Hay tres familias, cada una con un uso. La letra a mano nunca lleva un dato que haga falta citar, y nunca baja de 17 píxeles.

## Fórmulas con flechas
El lector puede no conocer $\sum$ ni el significado de una raya encima de una letra. La primera vez que aparece una fórmula importante, cada parte lleva una flecha y una frase.
:::anota
$$\n{1}{\operatorname{SE}(\bar y)}=\sqrt{\n{2}{1-\frac nN}}\;\frac{\n{3}{s}}{\n{4}{\sqrt n}}$$
1 arriba | el marcador señala de qué parte se habla
2 abajo | una nota por parte, no por letra
3 arriba | dice qué es, no cómo se llama
4 abajo | si algo sorprende, dice por qué
lee | cuánto se diferencian los hogares, repartido entre la raíz de cuántos visitaste, y un poco menos si visitaste a buena parte.
:::

- **Entre dos y cinco notas.** Con seis o más es difícil leerlas.
- **Menos de doce palabras cada una**, en minúscula y sin punto final.
- **Con cosas, no con definiciones.** "Lo que gasta la casa número $i$", y no "el valor de la variable para la unidad $i$".
- **Arriba y abajo por turnos,** para que las flechas no se crucen. En una demostración, a la derecha de su renglón.
- **"Se lee"** dice la fórmula completa en una frase que se pueda decir en voz alta. Va en la fórmula principal de la ficha.
- En el teléfono, la fórmula se achica hasta 18 px para verse entera. Si las flechas no caben, pasan a ser números.
- **Tocar un símbolo muestra su significado,** tomado de los renglones de Notación. Sale en el margen, o abajo si no hay margen. Un símbolo sin renglón no responde.
- **Una cita se lee sin subir a buscarla.** Al tocar "(b)" o "paso 4", o el botón de un cuadro "Usa", el resultado sale en el mismo lugar que el significado de un símbolo.
- **De noche, la figura de una ficha es una lámina** con margen oscuro alrededor. De día llega hasta el borde.
- **El renglón que se lee no se mueve** al girar el iPad ni al cambiar el ancho de la ventana. Con menos de 500 píxeles de alto solo queda fija la barra de partes.
- **La barra de partes marca dónde se está.** A la derecha de la línea van Límites, Código en R y Texto para el informe. Si una ficha no tiene una de esas secciones, su nombre no aparece.
- **Un salto se puede deshacer.** Hasta dos pantallas, la página se desplaza. Más lejos cambia de una vez y el título de llegada se dibuja. Durante medio minuto, un botón ofrece volver al mismo renglón.

## Bocetos
Cuando una fórmula sale de un dibujo, el dibujo va primero. Aquí, la varianza: cada distancia al promedio es el lado de un cuadrado.
:::boceto cuadrados 2 4 6 8

## Figuras que se mueven
Van sobre amarillo, y son lo único grande que va sobre amarillo. Llevan dos o tres flechas que digan qué mirar, y una frase debajo que cambia con los controles. La flecha señala la forma, nunca pasa por encima de un número.

- **Dos o tres casos con nombre** cuando la figura tiene mandos. Llevan los mandos a los valores que conviene mirar.
- **"Reiniciar la figura"** está en todas las que se pueden cambiar. Va en la última fila, junto a "Copiar la figura".
- Si el dibujo y sus mandos no caben juntos en la pantalla, el último mando usado queda fijo abajo mientras se ve la figura.
- "Copiar la figura" la lleva a un informe con fondo blanco, título, valores elegidos y la nota "Datos inventados". Lo que era blanco sobre amarillo recibe un contorno.
- La letra de una figura no baja de 14 píxeles en la computadora, y con los mandos en sus extremos ningún rótulo queda fuera del dibujo.
- **El mismo mando lleva el mismo nombre** en todas las figuras.
- **Todo lo que la frase nombra se ve.** Si dos líneas coinciden, la frase lo dice.

## Movimiento
Lo que hace lo mismo se mueve igual en toda la app. Hay cuatro tiempos, y ninguna figura elige el suyo.

| Tiempo | Duración | Uso |
|:--|:--|:--|
| Respuesta | 120 ms | Un botón presionado o un mando tomado. |
| Cambio | 240 ms, y 160 al cerrar | Una opción, una parte de la fórmula o un cuadro que se abre. |
| Pantalla | 200 ms | El paso de una pantalla a otra. |
| Figura | 1000 ms por acción | Lo que explica algo. Dos acciones son dos tiempos seguidos. |

- **Una curva para lo que llega** y otra para lo que cambia de lugar.
- **Tocar otra vez lleva al final,** para no esperar cuando se repite una acción.
- **El título de una ficha viaja** desde el renglón que se tocó hasta su lugar, y regresa al volver. El resto de la página aparece sin moverse.
- Con "reducir movimiento" se ve el resultado, sin recorrido.

## Vacío, espera y error
Siempre se sabe qué pasó y cuál es el paso siguiente: un título, una frase con la causa y uno o dos botones. El primero es el camino más probable y el segundo suele ser Buscar.

El aviso de espera aparece después de un segundo. Antes, solo parpadearía.

## Sugerencias
Toda sugerencia tiene cuatro partes: qué propone, el motivo, un botón para aceptarla y Deshacer.

- **Una por pantalla,** y nunca mientras se escribe una respuesta.
- **Si se rechaza,** no vuelve ese día.
- **Deshacer** queda a la vista hasta la siguiente acción.
- **Ficha siguiente:** la ficha, la Portada y el capítulo usan la misma regla, `src/avance/siguiente.ts`. Es una parte fija de la página, con su motivo aparte.
- **Continuación:** toda ficha y todo capítulo terminan igual, con `src/comun/Continuacion.tsx`. En la ficha dice la siguiente y la anterior en el orden del capítulo. En el capítulo, la ficha pendiente y los capítulos vecinos. La primera fila es la que continúa y lleva el botón. La ficha sugerida va después, sin botón destacado.
- **Lugar:** cada ficha dice su número dentro del capítulo, y la lista del capítulo y las figuras de su resumen usan el mismo número.

## Palabras
El lector es una persona inteligente que no ha estudiado el tema. Las frases son cortas y hablan de soles, casas y personas.

| En vez de | Se escribe |
|:--|:--|
| Es fundamental comprender que la varianza mide la dispersión. | La varianza dice qué tan distintas son las casas. |
| No es solo un número, es una herramienta poderosa. | Con 25 hogares, el promedio se mueve unos 1.8 soles. |
| Cabe destacar que $n$ representa el tamaño muestral. | $n$ es cuántos visitaste. |
| Exploremos juntos este fascinante concepto. | (se borra) |

- Nada de frases que servirían para cualquier tema. Si se puede borrar sin perder nada, se borra.
- Nada de anunciar lo que viene ni de repetir lo que ya se dijo.
- Un término técnico aparece después de la idea, no antes. La primera vez va en negrita, con su nombre en inglés: "una montaña, la **distribución muestral** (*sampling distribution*)".
- Cada número de una nota se comprueba igual que los de la teoría.

**Un rótulo nombra.** Títulos, botones y campos dicen el nombre de lo que contienen, sin preguntar ni conversar.

| En vez de | Se escribe |
|:--|:--|
| Lo que viene | Próximos repasos |
| Dónde vive tu avance | Ubicación del avance |
| ¿Qué necesitas hacer? | Guías de trabajo |

**Una palabra para cada cosa.** Quien lee tiene que reconocerla después en Lohr.
- **Error estándar** es de un estimador y **desviación estándar**, de los datos. Si también cuenta el sesgo, es la raíz del **error cuadrático medio**. "Error típico" no se usa.
- **Promedio** va en el texto. **Media**, donde nombra un símbolo o un resultado: la media de la muestra.
- **Muestra aleatoria simple** se dice completo la primera vez en cada ficha. Después basta "muestra simple".
- **Una imagen por idea:** montaña es la distribución muestral, cerro es la verosimilitud, red es el intervalo.
- **Significativo** lleva "estadísticamente", y al lado el tamaño del efecto. **Confianza** es cada cuánto acierta el método.
- Si una letra ya significó otra cosa, Notación lo avisa.

## Piezas
El remate escalonado abre cada sección. La línea gruesa bajo un botón dice que está elegido. Los octágonos numeran. No hay sombras, degradados ni esquinas muy redondas.
