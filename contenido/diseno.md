---
titulo: Guía de diseño
entrada: "Líneas de cartel art déco, y encima las notas de alguien que te lo está explicando con un lápiz en la mano."
---
## La idea
La página tiene dos voces. La **impresa** es exacta: letra con serifa, líneas rectas, colores planos, formas que se pueden dibujar con regla y compás. La **de lápiz** explica: letra a mano, flechas curvas y un marcador amarillo sobre la parte de la que habla.

Cada una hace su trabajo. Lo impreso se puede citar en un informe. Lo escrito a lápiz se lee como si alguien estuviera sentado al lado.

## Color
Un color quiere decir lo mismo en toda la app. Si en una figura algo es azul, es una estimación.

## Retícula
Todo empieza y termina en las mismas dos líneas: la barra, la figura, el texto y las secciones. Solo un fondo de color llega hasta el borde de la ventana.

- **Doce columnas, en tres zonas.** El título ocupa tres, la lectura seis y los apuntes tres. En una ventana angosta todo va en una columna.
- **La lectura mide 592 píxeles,** unos 66 caracteres por renglón, y no se ensancha para llenar la página.
- **La figura decide el alto.** El amarillo mide lo que mide su figura. Si es alta, a su lado suben la calculadora, la fórmula y las fichas vecinas.
- **64 píxeles entre secciones** y entre 16 y 32 dentro de cada una.
- **Los grupos llenan su fila.** Cuatro botones van en dos por dos, y ocho guías en dos filas de cuatro.

## Letras
Tres familias, cada una con su oficio. La letra a mano nunca lleva un dato que haga falta citar, y nunca baja de 17 píxeles.

## Fórmulas con flechas
Quien llega no tiene por qué saber qué es $\sum$ ni qué hace una raya encima de una letra. La primera vez que aparece una fórmula importante, cada parte lleva una flecha y una frase.
:::anota
$$\n{1}{\operatorname{SE}(\bar y)}=\sqrt{\n{2}{1-\frac nN}}\;\frac{\n{3}{s}}{\n{4}{\sqrt n}}$$
1 arriba | el marcador señala de qué parte se habla
2 abajo | una nota por parte, no por letra
3 arriba | dice qué es, no cómo se llama
4 abajo | si algo sorprende, dice por qué
lee | cuánto se diferencian los hogares, repartido entre la raíz de cuántos visitaste, y un poco menos si visitaste a buena parte.
:::

- **Entre dos y cinco notas.** Con seis ya nadie las lee.
- **Menos de doce palabras cada una**, en minúscula y sin punto final.
- **Con cosas, no con definiciones.** "Lo que gasta la casa número $i$", y no "el valor de la variable para la unidad $i$".
- **Arriba y abajo por turnos,** para que las flechas no se crucen. En una demostración, a la derecha de su renglón.
- **"Se lee"** dice la fórmula completa en una frase que se pueda decir en voz alta. Va en la fórmula principal de la ficha.
- En el teléfono, si no caben, las flechas pasan a ser números.

## Bocetos
Cuando una fórmula sale de un dibujo, el dibujo va primero. Aquí, la varianza: cada distancia al promedio es el lado de un cuadrado.
:::boceto cuadrados 2 4 6 8

## Figuras que se mueven
Van sobre amarillo, y son lo único grande que va sobre amarillo. Llevan dos o tres flechas que digan qué mirar, y una frase debajo que cambia con lo que haces. La flecha señala la forma, nunca pasa por encima de un número.

## Palabras
Se escribe como se habla con una persona inteligente que no estudió esto. Frases cortas, con soles, casas y personas.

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

**Una palabra para cada cosa.** Quien lee tiene que reconocerla después en Lohr.
- **Error estándar** es de un estimador y **desviación estándar**, de los datos. Si también cuenta el sesgo, es la raíz del **error cuadrático medio**. "Error típico" no se usa.
- **Promedio** va en el texto. **Media**, donde nombra un símbolo o un resultado: la media de la muestra.
- **Muestra aleatoria simple** se dice completo la primera vez en cada ficha. Después basta "muestra simple".
- **Una imagen por idea:** montaña es la distribución muestral, cerro es la verosimilitud, red es el intervalo.
- **Significativo** lleva "estadísticamente", y al lado el tamaño del efecto. **Confianza** es cada cuánto acierta el método.
- Si una letra ya significó otra cosa, Notación lo avisa.

## Piezas
El remate escalonado abre cada sección. La línea gruesa bajo un botón dice que está elegido. Los octágonos numeran. No hay sombras, degradados ni esquinas muy redondas.
