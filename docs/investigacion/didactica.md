# Cómo explicar mejor

Investigación didáctica, 23 de diciembre de 2026. Continúa los informes [16](../diseno/informes/16-ciencia-aprendizaje.md) (ciencia del aprendizaje), [18](../diseno/informes/18-repaso-progreso.md) (repaso) y [15](../diseno/informes/15-ejercicios.md) (ejercicios). No repite sus tablas: agrega demostraciones, notación y errores frecuentes, y revisa qué se construyó de lo que pedían.

**En una frase:** la app explica bien, pero casi todo lo hace ella. Lo que más falta es que te enseñe a leer una demostración, te deje completar pasos y te muestre con qué comparar lo que explicas.

## 1. Mejoras, en orden de utilidad

| # | Cambio | Qué hay hoy | Evidencia | Esfuerzo |
|---|---|---|---|---|
| 1 | **Pasos en blanco después de cada ejemplo resuelto:** falta uno, faltan dos, entero. | 1 de las 83 fichas completas tiene un problema así. El informe 16 ya lo ponía primero. **Hecho en 18 fichas de los capítulos 1, 4 y 6.** | Sólida para los ejemplos resueltos, media para ir quitando pasos | Medio |
| 2 | **Una guía de 15 minutos, "Cómo leer una demostración",** enlazada desde cada una. | No existe. | Media: tres experimentos | Bajo |
| 3 | **Una respuesta modelo en "Explícalo sin mirar",** que se abre después de escribir la tuya. | 308 preguntas en 83 fichas, ninguna con respuesta. | Media | Medio |
| 4 | **Nombrar el error, decir que es falso y explicar por qué,** en ese orden. | "Se confunde con" distingue dos ideas, pero no suele decir cuál es la lectura equivocada. **Hecho en los veinte capítulos.** | Sólida en ciencias, poca en estadística | Bajo |
| 5 | **Abrir cada demostración con su plan:** qué estorba, qué idea lo resuelve, dónde termina. | Lo hacían 4 de 98. **Hecho en los veinte capítulos.** | Débil a media | Bajo |
| 6 | **Arreglar el repaso.** No mostrar el título de la ficha antes de responder y hacer volver también las demostraciones (informe 18). | **Hecho el 23 de diciembre.** Antes la pantalla decía "Pregunta 1 de 3: Error estándar", y los problemas de demostrar casi nunca volvían. | Media | Bajo |
| 7 | **Un botón para ocultar las notas a mano.** Siguen visibles al entrar. | Las notas están siempre. | Media | Bajo |
| 8 | **Un árbol doble en la ficha de Bayes,** con personas y no con porcentajes. | Hay tabla de mil encuestas, que ya es buena. | Media: un ensayo grande | Medio |
| 9 | **Avisar que $E(X)$ no es una función de $X$.** | La notación dice que es "un número fijo", sin nombrar la confusión. | Débil | Bajo |

Se empieza por 6, 4 y 5, que cuestan poco, y se sigue con 1 en los capítulos 1, 4 y 6. Gonzalo aprobó este orden.

## 2. Qué dice la evidencia

Los efectos están en desviaciones estándar. Casi todos los participantes son universitarios. **No encontré ensayos con adultos que estudien estadística por su cuenta.** Una [revisión británica](https://assets.publishing.service.gov.uk/media/63d13bfdd3bf7f3c4df599f4/Numeracy_skills_interventions_for_adults__19+__A_systematic_review_of_the_evidence.pdf) sobre matemática básica para adultos reunió 209 estudios y los califica de calidad mixta. Aplicar todo esto a Gonzalo es una inferencia.

### Más sólida: metaanálisis

- **Ejemplos resueltos:** 0.48 en matemática, con 55 estudios. Pedir una explicación junto al ejemplo resta ([Barbieri y otros, 2023](https://link.springer.com/content/pdf/10.1007/s10648-023-09745-1.pdf)).
- **Textos que nombran el error y lo desmienten:** 0.41, intervalo de 0.30 a 0.51, con 44 comparaciones ([Schroeder y Kucera, 2022](https://link.springer.com/article/10.1007/s10648-021-09656-z)). La mayoría son de ciencias naturales.
- **Explicarse lo que se lee:** 0.55 en general ([Bisra y otros, 2018](https://link.springer.com/article/10.1007/s10648-018-9434-x)). En matemática mejora de poco a moderado al momento, y hay menos pruebas de que dure ([Rittle-Johnson y otros, 2017](https://link.springer.com/article/10.1007/s11858-017-0834-z)).

### Media: pocos experimentos, o uno grande

- **Enseñar a leer demostraciones.** Un cuadernillo de 15 a 20 minutos pide decir la idea de cada renglón y unirla con lo anterior. Mejoró la comprensión en 0.95 con 76 estudiantes. En clase, con 107, dio 0.41 al momento y 0.35 a los veinte días ([Hodds, Alcock e Inglis, 2014](https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf)). El grupo de comparación leyó otra cosa, no usó otro método de estudio.
- **Guiar demasiado puede costar memoria.** Con 49 estudiantes, una demostración con audio y animaciones se entendió igual que la impresa. A las dos semanas perdió 2.8 puntos de 18, contra 1.3 ([Roy, Inglis y Alcock, 2017](https://core.ac.uk/download/288369303.pdf)). Nuestras flechas no son audio ni animación, pero también dirigen la mirada. De ahí la mejora 7.
- **La nota sirve hasta que el símbolo se vuelve familiar.** En cuatro experimentos, la notación nueva estorbó y las palabras ayudaron. Con la notación ya aprendida ganó la fórmula, y agregarle mucho texto no sirvió ([Leung, Low y Sweller, 1997](https://data.zhenzhi.com/details/1/868402637), leído en resumen).
- **Uno se califica con generosidad.** Con 131 universitarios que inventaban ejemplos de un concepto, el exceso de confianza fue de 23 puntos. Ver un ejemplo experto lo redujo; una lista de ideas sueltas, no ([Froese y Roelle, 2022](https://link.springer.com/content/pdf/10.1007/s11409-022-09293-z.pdf)). Por eso la mejora 3 pide una respuesta modelo y no una lista de puntos.
- **Bayes con personas.** En 515 estudiantes sorteados entre cinco grupos, media hora con un árbol doble y conteos superó en 23 puntos porcentuales a usar solo conteos, ocho semanas después ([Steib y otros, 2025](https://epub.uni-regensburg.de/59545/1/1-s2.0-S0959475224001592-main.pdf)). En otro estudio sin entrenamiento, la tabla dio más aciertos que el árbol doble: 69 % contra 51 % ([Böcherer-Linder y Eichler, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6401595)). La tabla actual se queda.
- **Hacer rinde más que leer.** En dos cursos en línea, practicar se asoció con mejores notas entre 2.4 y 5.6 veces más que leer ([Carvalho y otros, 2017](https://escholarship.org/content/qt00w8g6df/qt00w8g6df.pdf)). Son datos de uso, no un sorteo.

### Débil

- **Dar primero el plan.** Con demostraciones ordenadas por niveles se explicaron mejor las ideas clave y bajó un poco el resto (Fuller y otros, citado en [esta revisión](https://arxiv.org/pdf/1806.06892)). Rotular las partes de un ejemplo de probabilidad ayudó en problemas nuevos, aunque no en todos ([Catrambone, 1994](https://link.springer.com/content/pdf/10.3758%2FBF03198399.pdf)).
- **Desmentir en estadística.** Con 53 estudiantes, los errores previos bajaron la comprensión de un texto normal sobre covarianza y no la del que los desmentía ([Prinz y otros, 2017](https://escholarship.org/content/qt39r9t8tk/qt39r9t8tk.pdf?t=sgikd7)). Otro estudio redujo mucho los errores sobre el valor p, pero midió enseguida y comparó con un texto de otro tema ([Hefter, 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13198534/)).
- **$E(X)$ leído como $f(x)$.** Le pasó a los ocho estudiantes entrevistados, aunque siete hacían bien la cuenta ([Kim y Fukawa-Connelly, 2019](https://core.ac.uk/download/267592731.pdf)). Un estudio anterior describe que los símbolos les parecen arbitrarios ([Kim y otros, 2016](https://doi.org/10.1007/978-3-319-23470-0_21), resumen).

### Lo que no hace falta cambiar

- **El orden entre fórmula y ejemplo.** Un experimento de 2026 sobre desviación estándar no encontró diferencia, ni entre datos reales e inventados ([Lyon y Dean Marshall](https://www.eurekalert.org/news-releases/1150592), leído en la nota de prensa, que no dice cuántas personas fueron).
- **Las cuatro casas no reemplazan la demostración general.** Los estudiantes prefieren una demostración hecha sobre un ejemplo, pero no aprendieron más con ella ([experimento de 2020](https://doaj.org/article/edcd3c5ecdfd4edb94575957a130a3ea), resumen). Como comprobación al lado, están bien.
- **Una pregunta en cada renglón.** Resta, según Barbieri. Mejor enseñar una vez a leer (mejora 2) y dejar un solo paso en blanco por demostración.

## 3. Antes y después

Son propuestas de texto. Las fichas no se tocaron.

### 3.1 Valor p: por qué las falsas alarmas están controladas

Usa las mejoras 1 y 5. Está en `valor-p.md`, pasos 2 y 3.

**Antes**

> Ordena los $M$ repartos del más extremo al menos extremo, según $|T|$. El valor p de un reparto cuenta cuántos hay al menos tan extremos como él, dividido entre $M$.
>
> Junta los repartos con $p\le\alpha$ y llama $k$ a cuántos son. Toma el menos extremo de ellos, $z^*$. Los $k$ son al menos tan extremos como $z^*$, así que $k\le M\cdot p(z^*)\le M\alpha$.

Es correcto, pero aparecen cuatro letras antes de saber para qué.

**Después**

> **El plan.** Quieres saber cada cuánto sale un p chico cuando el programa no hizo nada. Si no hizo nada, todos los repartos eran igual de probables. Entonces basta contar cuántos repartos tienen un p chico.
>
> **Cuéntalos con los ocho hogares del ejemplo.** Ordena los 70 repartos por el tamaño de su diferencia. Estos son los más extremos:
>
> | Diferencia | Repartos | Acumulado | Su valor p |
> |--:|--:|--:|--:|
> | 6 | 2 | 2 | 2/70 = 0.029 |
> | 5 | 2 | 4 | 4/70 = 0.057 |
> | 4.5 | 2 | 6 | 6/70 = 0.086 |
> | 4 | 4 | 10 | 10/70 = 0.143 |
>
> Mira las dos últimas columnas: el valor p es el acumulado entre 70. Con el corte en 0.10 pasan 6 repartos, y 6 de 70 es 0.086, menos que 0.10. Con el corte en 0.05 pasan 2, que son 0.029.
>
> **Ahora con letras.** Pasan $k$ repartos de $M$. El último que pasa, $z^*$, tiene a los $k$ en su acumulado, así que $k\le M\,p(z^*)$. Y pasó porque $p(z^*)\le\alpha$. Entonces $k\le M\alpha$.
>
> **Te toca.** En las cuatro casas, las seis diferencias son $-1.5,-1.5,0.5,-0.5,1.5,1.5$. Con un corte de 0.70, ¿cuántos repartos pasan? *Cuatro: su p es 4/6 = 0.67. Los otros dos tienen p = 1.*

### 3.2 Intervalo: qué describe el 95 %

Usa la mejora 4. Está en `intervalo.md`, al final de "La idea".

**Antes**

> **El 95 % es del método.** El intervalo de tu informe ya lo atrapó o no lo atrapó, y no tienes cómo saberlo.

**Después**

> **Mucha gente lee** "hay 95 % de probabilidad de que el valor real esté entre 49 y 55". **No es eso.** El valor real está quieto, y tu red ya cayó. Lo que cambia de una muestra a otra es la red.
>
> Míralo en las cuatro casas, donde el promedio real es 5. Estas son todas las redes posibles con dos casas:
>
> | Muestra | Red | ¿Atrapa el 5? |
> |:--|:--|:--|
> | A y B | 1.6 a 4.4 | No |
> | A y C | 1.2 a 6.8 | Sí |
> | A y D | 0.8 a 9.2 | Sí |
> | B y C | 3.6 a 6.4 | Sí |
> | B y D | 3.2 a 8.8 | Sí |
> | C y D | 5.6 a 8.4 | No |
>
> Ninguna atrapa "al 95 %": cada una acierta o falla. El porcentaje sale de contar redes, y aquí son 4 de 6. No llega a 95 % porque con dos casas el 1.96 se queda corto. Con muestras grandes sí se acerca.

La tabla también prepara [por qué t y no z](../../contenido/fichas/t-no-z.md).

### 3.3 Efecto de diseño: del ejemplo a hacerlo solo

Usa las mejoras 1 y 3. Está en `deff.md`, entre "Un ejemplo resuelto" y "Problemas".

**Antes**

> | Reparto | deff | Valen | Margen |
> |---|---|---|---|
> | 60 puntos de 20 | 2.9 | 414 | ±4.8 |

La tabla trae el resultado, sin los pasos. El primer problema ya pide hacerlo solo.

**Después**

| | Resuelto | Falta uno | Faltan dos | Entero |
|:--|--:|--:|--:|--:|
| Puntos y entrevistas en cada uno | 60 de 20 | 80 de 15 | 50 de 12 | 40 de 25 |
| ICC | 0.10 | 0.05 | 0.15 | 0.08 |
| Compañeros de cada persona, $b-1$ | 19 | 14 | 11 | |
| Lo que suman, por la ICC | 1.9 | 0.70 | 1.65 | |
| Más el 1 propio: deff | 2.9 | 1.70 | ____ | ____ |
| Entrevistas entre deff | 414 | ____ | ____ | ____ |
| *Respuestas* | | *706* | *2.65 y 226* | *2.92 y 342* |

Lo que la app debe reconocer en la última fila:

| Si escribe | Qué pasó | Qué le dice |
|:--|:--|:--|
| 686, 214 o 333 | Usó $b$ y no $b-1$ | "Contaste a la persona como compañera de sí misma." |
| 920, 369 o 585 | Dividió entre la raíz del deff | "Esa raíz sirve para el margen. Para contar entrevistas va el deff completo." |

Y en "Explícalo sin mirar", la pregunta "por qué va $b-1$ y no $b$" tendría esta respuesta modelo:

> Porque cada persona se parece a las otras de su punto, no a sí misma. Se comprueba con una sola entrevista por punto: $b-1=0$, el efecto es 1 y no pierdes nada.

## 4. La guía para leer demostraciones, en borrador

Va en `contenido/guias/`. Es una adaptación propia de la idea de Hodds, Alcock e Inglis, no una copia de su cuadernillo.

1. **Lee primero el final.** ¿Qué tiene que quedar probado?
2. **Di el plan en una frase.** ¿Qué estorba y con qué se quita?
3. **En cada renglón, pregúntate** qué cambió, qué regla lo permite y para qué se hizo. "Ya entendí" no cuenta como respuesta. Repetir el renglón con otras palabras, tampoco.
4. **Ponle números** con las cuatro casas donde te pierdas.
5. **Cierra y cuéntala** en tres frases. Si una no sale, vuelve solo a ese paso.

Las preguntas del final de cada demostración pueden cubrir lo que propone [Mejía-Ramos y otros, 2012](https://link.springer.com/doi/10.1007/s10649-011-9349-7): qué significa cada parte, por qué se sigue, cuál es la idea, en qué partes se divide y cómo se ve en un ejemplo. Es un marco para preguntar, no una prueba de que funcione.

## 5. Límites

- Las páginas se leyeron con una herramienta que extrae el texto y responde preguntas, no hoja por hoja. Donde vi solo un resumen o una nota de prensa, lo digo.
- El orden de las mejoras es juicio mío: combina evidencia, lo que falta en la app y lo que cuesta.
- Nadie probó estas mejoras en la app. Una forma simple: poner pasos en blanco en la mitad de las fichas de un capítulo y comparar los aciertos del repaso a los 21 días. Con una sola persona da una pista, no una prueba.
- Los números de la sección 3 y los conteos de fichas se rehacen con `python3 docs/investigacion/didactica-cuentas.py`. Los conteos son del 23 de diciembre y cambiarán. El de demostraciones con plan lo hice leyendo su comienzo, y no está en ese archivo.
