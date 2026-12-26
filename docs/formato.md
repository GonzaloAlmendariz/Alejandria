# Cómo se escribe una ficha

El id, el título, el capítulo, la clase y lo que necesita salen de `contenido/temario.txt`. El resto va en `contenido/fichas/<id>.md`.

## Cabecera
`en`, `simbolos`, `alias`, `preguntas`, `respuesta` (hasta 25 palabras), `formula`, `figura`, `calculadora`, `ejercicios` (ids del banco), `apuesta` (`p`, `o` con la correcta primero, `x`), `confunde` (pares id y texto), `borrador`, `falta`.

`alias` lleva solo nombres del concepto, porque salen en el índice de la A a la Z. Las palabras con las que alguien lo buscaría sin saber cómo se llama ("nadie abrió la puerta", "sirvió el proyecto") van en `contenido/cotidianas.yml`, que solo usa el buscador.

También son del buscador `contenido/formas.yml`, con las maneras usuales de escribir la fórmula de cada ficha ("s/√n"), y `contenido/sentidos.yml`, con las palabras que nombran varias cosas ("media", "error", "β") y sus dos a cuatro significados. Las funciones del código de R se leen solas.

El primer par de `confunde` nombra el error más común: la lectura equivocada entre comillas y en negrita, "Es falso" (con su condición, si depende) y por qué. Después puede decir en qué se distingue de la otra ficha. Si lleva una cifra, se comprueba en `verificacion/`.

## Secciones
La idea, Notación, Definición y supuestos, Teorema, Demostración, Comprobarlo a mano, Un ejemplo resuelto, Problemas, Cuándo no vale, En R, Para el informe, De vuelta a Lohr (o Dónde leerlo) y Explícalo sin mirar. Una figura extra es `## Figura nombre | Título`. Si el nombre empieza con `recorrido-`, es una figura por pasos con su propia fórmula: vive en `src/figuras/recorridos/`, se arma con `recorrido.ts` y sus números se rehacen en `verificacion/recorridos.py`.

En pantalla, seis secciones llevan otro nombre: Límites, Código en R, Texto para el informe, Relación con Lohr, Lecturas y Puntos para explicar. El cambio está en `EN_PANTALLA`, en `scripts/contenido.mjs`, y los archivos conservan el título de esta lista.

Una comparación escrita en `confunde` también se ve en la otra ficha, si ella no tiene la suya. Por eso conviene que la frase se entienda sola.

- **Notación:** una fila por símbolo, `- símbolo | qué es | en las cuatro casas`. Todo símbolo que se repite en la ficha lleva su fila. Los que ya se explicaron en una ficha anterior van al final, bajo `### Símbolos de fichas anteriores`, y la app los muestra cerrados. `node scripts/simbolos.mjs <id>` dice cuáles faltan; solo avisa, porque una misma letra puede cambiar de sentido entre fichas.
- **Teorema:** cada `### a. …` va en la banda azul. **Demostración:** abre con `**El plan.**` y un `###` por paso. El plan dice qué dificultad hay, qué idea la resuelve y dónde termina, en tres o cuatro frases y sin repetir los pasos.

## Bloques
Se abren con `:::` y se cierran con `:::`.

- Al lado de un paso: `:::usa id-de-ficha`, `:::casas`, `:::nota Título`, `:::cuenta Título`.
- `:::usa covarianza b` muestra el resultado (b) de esa ficha al tocar el botón. Sin letra muestra todo su teorema. Con `ficha` en lugar de la letra, el botón la abre: es para una regla que ella no enuncia.
- "(b)" y "paso 4" se vuelven botones solos cuando la ficha tiene ese resultado o ese paso.
- En `## Explica`, `:::modelo Pregunta` da un texto con el que comparar la explicación propia: el párrafo, una línea `- idea` por cada idea que lleva y `falta | ` con la omisión más frecuente. Aparece después de escribir y la app no califica.
- En "Un ejemplo resuelto", `:::repite` repite el cálculo con otros datos y va quitando pasos: falta el último, faltan dos y se hace entero. Cada fila es `- Nombre | caso 1 | caso 2 | …`. El caso 1 es el ejemplo. Los pasos llevan qué se hace, `- Nombre :: la raíz de la varianza | …`, y lo que se pide va entre corchetes, `[3.74]`. `si Nombre | valor en cada caso | por qué` responde a un error previsible y `tol Nombre | 1` acepta más diferencia que un redondeo. No entra en el avance. Las cuentas y los errores se rehacen en `verificacion/repite.py`.
- `:::calculo 3` en un problema es un cálculo ajeno con un solo error, aquí en la línea 3: una línea `- paso | cuenta` por paso y `corrige | cuenta corregida | por qué`. Se toca la línea donde empieza el error. Las cuentas se rehacen en `verificacion/calculos.py`.
- Cada `:::si` lleva su cuenta equivocada en `verificacion/errores.txt`; si el número no sale de ella, `npm run cuentas` se detiene.
- En `## Demostración`, antes del primer paso, `:::completa` hace que Estudiar muestre los pasos de a uno y pida completar algo antes del último: la pregunta y las opciones `- texto :: explicación`, la primera correcta. Hay una de prueba, en `error-estandar`.
- `:::gemelo gemelo-fpc` en un problema ofrece "Repetir con otros números" después de ver la solución. Los gemelos están en `src/ejercicios/gemelos.mjs` y `verificacion/gemelos.py` los rehace por otro camino.
- En un problema: `:::respuesta valor [tolerancia] [unidad]` (la unidad, como `%`, `soles` o `puntos`, se ve dentro del campo), `:::si valor [familia]` para un error previsible (las familias están en `src/ejercicios/familias.mjs` y permiten reconocer el mismo error en fichas distintas), `:::opciones` (la primera es la correcta, `texto :: explicación`), `:::pista` y `:::solución`. En pantalla las opciones cambian de orden: la solución no dice "la primera" ni "la segunda". Si empieza con "La primera.", la app pone en su lugar el texto de la opción correcta.
- Un problema que se apoya en el ejemplo o en un problema anterior ("con esos números") se anota en `contenido/contexto.yml`, con un texto corto que da solo los datos que faltan o con el lugar de la ficha que se muestra. El Repaso y los problemas mezclados los muestran junto a él.
- En un capítulo: `:::margen Título`.

Un término enlazado es `[[id|texto]]` y una cita, `@lohr(2.3)`.

## Comprobación
En `verificacion/capNN.py`, `comprueba("id", …)` recibe los valores recalculados de cada `:::respuesta`, en orden. Si falta una ficha, `npm run cuentas` falla.

## Guías, `contenido/guias/<id>.md`
Cabecera: `orden`, `titulo` y `preguntas` (como las buscaría). El cuerpo son entre tres y cinco pasos con `##`. Un paso puede llevar `:::calculadora <id> campo=valor` con una calculadora ya rellena, y `:::copia` con un texto listo para copiar.

Una guía que se llena con datos propios tiene un modelo en `src/guias/`, anotado por su id en `src/guias/index.ts`. Sus pasos dicen qué campos llevan con `:::campos clave clave`, y todos alimentan un solo resultado, con su texto para copiar. En ese texto, lo que falta completar va entre corchetes. Cada modelo se rehace por otro camino en `verificacion/guias_datos.py`.

Una última sección `## En R`, que no cuenta como paso, lleva en un solo bloque el código de la tarea completa. Se corre en R con una base inventada antes de subirlo.

## Historias, `contenido/historias/<id>.md`
Cabecera: `titulo`, `anio` (negativo si es antes de Cristo), `cuando` si no basta el año, `lugar`, `capitulos` que cierra, `fichas` y `linea`. Después del relato van tres secciones: `## Idea principal`, `## Información sin confirmar` (o `## Puntos en disputa`) y `## Fuentes`. Sin alguna de ellas no compila.

- Un término se enlaza a mano con `[[id|texto]]`. Al tocarlo, la respuesta de la ficha se abre debajo del párrafo.
- Cada fuente lleva después de dos puntos qué dato respalda. Si no se leyó o se leyó solo una parte, se dice.
- `figura` pone una figura de `src/figuras/historias.ts` después del relato. Si pide estimar un dato, el relato no lo cuenta y el dato va en `## Resultado`, que se lee después de comparar.

## Laboratorio, `contenido/laboratorio/<id>.md`
```
orden: 1
titulo: La montaña de promedios
capitulo: 1
fichas: [error-estandar]    # la primera recibe la explicación escrita y el gemelo
antes: varianzas            # opcional: la ficha que se entiende mejor después de esta dinámica; Estudiar la ofrece en su primer paso
linea: "Una frase para la lista."
apuesta:
  p: "La pregunta de la apuesta."
  unidad: soles             # o bien `o: [correcta, otra, otra]`
  min: -100                 # si no se pone, no acepta negativos; también hay `max`
  rangos:
    - [20, 1000, "Qué confundió quien apostó en este rango."]
    - [3, 3, "Un número exacto se explica aunque haya quedado cerca.", pobres]   # el cuarto dato, si va, es la decisión con la que vale, o una lista
segunda:                    # casos para volver a apostar con otros datos; se usa el primero que cambie algo
  - [[0, null], "Ahora cada muestra tiene 25 hogares en lugar de 100."]
```
En `segunda`, la primera lista dice dónde va cada mando, en el orden en que aparecen: el valor de una regla, el número de opción de un grupo, contando desde 0, o `null` para no moverlo.

El cuerpo es el encargo. Después van `## Después` (la explicación), `## Señal de aprendizaje` y `## Gemelo`, con un solo problema en el formato de las fichas. La figura se llama igual que el archivo en `JUEGOS`, dentro de `src/laboratorio/juegos.ts`, y sus números se rehacen en `verificacion/laboratorio.py`.

## Notas junto a un paso
Una nota propia guarda la sección y el título del paso donde se escribió. Si el título de un paso cambia, sus notas dejan de verse al lado y quedan en la lista del final con el título anterior: conviene no cambiarlo sin motivo. En una misma sección no se repiten títulos de pasos.

## Correcciones, `contenido/correcciones.json`
Cuando se corrige un error de una ficha (un número, una explicación, un código o una calculadora), se agrega una entrada: `id`, `fecha` del PR, `parte` con el nombre que se ve en pantalla, `fichas`, `antes`, `ahora` y `motivo`. Quien ya leyó esa ficha ve el aviso al abrirla y en la Portada. Los cambios de estilo no llevan entrada. El `id` no se cambia después: con él se anota que la corrección se leyó.

## Capítulos, `contenido/capitulos/NN.md`
Cabecera: `titulo`, `parte` (`estadistica`, `muestreo`, `impacto` o `matematica`), `pregunta` (va bajo el título), `entrada` (la prueba de entrada) y `texto: |`, los párrafos que presentan el tema. Salen antes de la lista de fichas, con el título "Presentación". Son obligatorios, con dos párrafos o más: una prueba lo revisa. El cuerpo son secciones con `##`.

Un capítulo nuevo lleva cuatro archivos con su número: `contenido/capitulos/NN.md`, `src/figuras/portadas/NN.svg` (el dibujo de 400 por 283, sin la etiqueta `<svg>`), `src/figuras/capNN.ts` y `verificacion/capNN.py`. Sus fichas van en `contenido/temario.txt`. La numeración puede tener huecos.

## Notas a mano con flechas
Las reglas de estilo están en `contenido/diseno.md`. El modelo completo es `contenido/fichas/varianzas.md`. Sirven en cualquier parte del texto: secciones, pasos de una demostración, soluciones, guías y capítulos.

### Una fórmula
```
:::anota
$$S^2=\n{1}{\frac1{N-1}}\;\n{2}{\sum_{i=1}^{N}}(\n{3}{y_i}-\bar y)^2$$
1 abajo | al final, repartes el total
2 arriba | suma, desde la casa 1 hasta la última
3 abajo | lo que gasta la casa número $i$
lee | la fórmula completa, dicha en voz alta.
:::
```
- `\n{1}{...}` marca una parte. Cada número marcado tiene su nota, y al revés; si no, no compila. El mismo número puede marcar dos partes: la flecha va a la primera.
- La flecha busca sola un camino que no tache texto (`src/comun/flechas.ts`). En una fracción, la nota del numerador sube y la del denominador baja, aunque se haya escrito al revés, si caben.
- El lugar es `arriba`, `abajo` o `derecha`. `derecha` es para demostraciones con `aligned`: ahí separa los renglones con `\\[16pt]` para que quepan las flechas.
- `lee` es obligatorio en la fórmula principal de una ficha y opcional en las demás. Dice la fórmula entera, en su orden, sin explicar de más.
- Cada nota lleva escondida su parte, para quien escucha la ficha: "V de X: qué tanto varía X". La arma `scripts/voz.mjs`, y si la parte es larga o no la reconoce, se escucha solo la nota.
- Como mucho cinco notas, de doce palabras o menos. Entre notas del mismo lado hace falta sitio: unos 120 píxeles cada una. Si no caben, salen números en vez de flechas.
- En la cabecera, `formula: |` acepta lo mismo, sin `:::anota`: primero la línea `$$...$$` y debajo las notas.

### Una frase
```
:::anota
"Media 13.0, {1:desviación estándar 3.8} (n = 5)."
1 arriba | cuánto se diferencian los trabajadores
:::
```

### Una salida de R
```
:::salida R 4.3.3 y survey 4.2.1
  {1:mean}     {2:SE}
y   {1:14} {2:1.8128}
1 arriba | el promedio de los cinco
2 abajo | el error estándar
:::
```
Va debajo del código que la produce, con las versiones con que se obtuvo. Se copia de R tal cual y se marcan sus partes; las notas van `arriba` o `abajo`. La flecha de arriba llega al primer lugar marcado y la de abajo, al último. Sus números se rehacen en `verificacion/salidas.py`, que lee la base del código de la ficha.

### Un boceto
`:::boceto cuadrados 2 4 6 8`, en una sola línea y sin cierre. El primer dato es el nombre del dibujo en `src/figuras/bocetos.ts` y el resto, sus números. Un boceto nuevo recibe el ancho y los números, y devuelve el SVG. No se mueve.

### En las figuras
`apunta([x, y], [x, y], ["primer renglón", "segundo"], { a, curva, debajo })`, de `kit.ts`, escribe la nota y dibuja su flecha. `flechita(desde, hasta, curva)` dibuja solo la flecha. En pantallas angostas usa notas de dos o tres palabras.

`casos([m1, m2], [["Estudio chico", [40, 3]]])` agrega los casos con nombre, con un valor por mando. Los nombres que se repiten entre figuras están en `NOMBRE`. El botón "Reiniciar la figura" lo pone `index.tsx`.

Si un mando es una letra de la fórmula principal, lleva `letra` ("b", "ρ", "w_i", "hat(θ)") y la figura llama a `cuenta(c.raiz, ...)` en cada dibujo, con la fórmula escrita en números: `= 1 + (${dato(m1, b)} − 1) × ${dato(m2, "0.10")} = <b>3.40</b>`. Al mover el mando se marca su letra, y tocar un número lleva a su mando. Solo se anota cuando el resultado es el mismo que da la figura. `qa:navegador` rehace la cuenta.

### Qué revisar en una ficha
1. La fórmula de la cabecera, con sus partes señaladas.
2. La figura, con dos o tres flechas que digan qué mirar.
3. Notación: un símbolo que confunda (sombreros, rayas, subíndices), señalado por partes.
4. Definición, teorema y cada paso de la demostración donde algo desaparece o cambia de forma.
5. Una cuenta con números, para ver de dónde sale cada uno.
6. Ejemplo, una solución, "Cuándo no vale" y "Para el informe", si llevan fórmula o cifras.
7. El texto alrededor: borra lo que la nota ya dice, y lo que serviría para cualquier otro tema.

Para mirarla: `node scripts/qa/navegador.mjs --solo=<ficha> --fotos=<carpeta>`, después de `npm run build`. La prueba falla si dos notas se pisan o se salen.

## Casos para elegir el método

`contenido/casos.json` tiene los casos de "Elección del método". `caso` lleva entre corchetes el único dato que decide y ese dato se señala al responder. `metodo` es el correcto, `porque` lo explica y `otros` trae dos métodos más, cada uno con lo que le falta para servir en ese caso. `caps` dice en qué capítulos aparece. En el Repaso salen los casos de las fichas ya abiertas. Lo que se responde aquí no entra en el avance.
