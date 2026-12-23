# 03. Contenido teórico de probabilidad

Investigación del 23 de diciembre de 2026. Cubre esperanza, varianza, covarianza, probabilidad condicional, Bayes, esperanza condicional, grandes números y límite central, y el puente hacia el capítulo 2 de Lohr.

La idea que ordena todo el informe: en el muestreo de Lohr, **lo que gasta cada hogar está fijo y lo único al azar es a quién le toca salir**. La probabilidad de los cursos introductorios suele ir al revés: el dato es lo aleatorio. Si la app no hace ese cambio explícito, las fórmulas del capítulo 2 se leen como símbolos sueltos.

---

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1.1. Agregar tres fichas al capítulo 1: «Sorteado o no», «Covarianza» y «De dónde sale 1 − n/N»

- **Cambio:** las tres entran antes de «Error estándar». La covarianza deja de esperar al capítulo 3.
- **Por qué:** la teoría del capítulo 2 de Lohr (sección 2.9) se apoya en una variable que vale 1 si el hogar salió y 0 si no, y en la covarianza entre dos de ellas. Hoy el plan cierra el capítulo 1 sin ninguna de las dos, y la covarianza llega recién después de los experimentos. Con las fichas nuevas, la fórmula del error estándar se deduce en cuatro pasos (sección 3.2).
- **Esfuerzo:** medio. Una ficha completa y dos breves, con una sola figura nueva.

### 1.2. Rehacer la ficha de esperanza alrededor de la palabra «ponderado»

- **Cambio:** la figura permite cambiar la manera de sortear, no solo el gasto de las casas. Tres botones: todas las parejas, solo vecinas y una cuadra entera.
- **Por qué:** la maqueta dice «si promedias esos seis promedios, sale justo el verdadero». Es cierto porque las seis parejas tienen la misma probabilidad, y eso no se dice. Quien memorice «promedio de los promedios» se pierde apenas las probabilidades cambian, que es lo que pasa en estratos, conglomerados y pesos.
- **Esfuerzo:** medio. La ficha completa está en la sección 3.1.

### 1.3. Enseñar Bayes con una tabla de personas contables, no con un árbol ni con la fórmula

- **Cambio:** figura principal, tabla de doble entrada con cuentas enteras, junto a La Ciudad encendida. El árbol queda fuera. La fórmula aparece al final.
- **Por qué:** en un experimento con 688 universitarios, la tabla llegó a 69 % de aciertos y el árbol a 32 % ([Böcherer-Linder y Eichler, 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6401595)). En otro con 540, la tabla obtuvo 72 % y el árbol 37 % ([Eichler, Böcherer-Linder y Vogel, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7472875)).
- **Esfuerzo:** medio. Ficha completa en la sección 3.3.

### 1.4. Separar las varianzas que hoy comparten nombre

- **Cambio:** una ficha breve, «Cuatro varianzas», con las mismas cuatro casas. En el índice, «Varianza» deja de tener un solo símbolo (S²).
- **Por qué:** el plan y la maqueta ya se contradicen. En el plan, la ficha 3 mide cuánto se alejan los seis promedios (1.67). En la maqueta, la sección «Varianza» mide cuánto se diferencian las casas (6.67). Son dos cosas distintas y Lohr usa las dos en la misma línea.
- **Esfuerzo:** bajo. La tabla está en la sección 3.4.

### 1.5. No dejar que la simulación «demuestre» que el promedio es insesgado

- **Cambio:** en La Ciudad, escribir siempre el valor exacto («el centro es 21.6 con 25, con 100 o con 400») y usar la montaña sobre todo para mostrar la forma. El ancho va siempre junto al número de la fórmula, como ya hace la maqueta. Si se muestra el promedio de las simulaciones, con un decimal.
- **Por qué:** al simular, el centro de la montaña parece acercarse al valor real cuando sube n. Es un efecto de la simulación, no del método, y sacar más muestras no lo corrige. [Watkins, Bargagliotti y Franklin, 2014](https://jse.amstat.org/v22n3/watkins.pdf) lo documentan con docentes que concluyeron justo eso. Entre las salidas que proponen está enumerar todas las muestras de una población chica. Las cuatro casas hacen eso, y además sin repetir casas, como en una encuesta real.
- **Esfuerzo:** bajo. Son dos frases y un redondeo.

### 1.6. Convertir la probabilidad en un bloque propio, repartido en cuatro momentos

- **Cambio:** sacar condicional, Bayes, covarianza, grandes números y límite central del capítulo 3. Quedan 14 temas en 13 fichas (condicional y Bayes comparten una), en cuatro tramos, cada uno justo antes de donde se usa (sección 2.1). El capítulo 3 conserva distribuciones, pruebas, poder y tamaño de muestra.
- **Por qué:** el capítulo 3 mezcla lo que Gonzalo domina (valor p, errores, t) con lo que le falta. Y ya está partido en dos en el orden sugerido, lo que confunde el índice.
- **Esfuerzo:** bajo en contenido, medio en el índice. Si el temario no se renumera, basta con llamarlo «P» y dejar los demás números como están. Lo decide el informe 01.

### 1.7. Tocar un número para elegir «entre quiénes divido»

- **Cambio:** en todas las figuras de probabilidad condicional, el gesto principal es escoger el denominador. Al tocar una fila o una columna, el resto de La Ciudad se apaga.
- **Por qué:** según la lectura completa de su libro, el error de la sección 7.5 es exactamente ese: el gráfico divide entre los que confían y el texto lee como si dividiera entre los que ven bien la economía. En los estudios, confundir la condicional con la conjunta o con su inversa es de lo más frecuente (sección 2.3).
- **Esfuerzo:** bajo, si la figura ya existe.

---

## 2. Hallazgos con su evidencia

### 2.1. Los 14 temas, en orden

«Completa» lleva figura propia y ejercicios. «Breve» lleva idea, fórmula, ejemplo y dónde leerlo.

| Tramo | Ficha | Tipo | Necesita antes | Abre la puerta a |
|---|---|---|---|---|
| **A. Antes del error estándar** | 1. Qué es lo que se sortea | Breve | Nada | Todo lo demás |
| | 2. Sorteado o no (variable indicadora) | Breve | 1 | Peso, probabilidad de inclusión |
| | 3. Esperanza | Completa | 1 | Insesgado, sesgo |
| | 4. Cuatro varianzas | Breve | 3 | Error estándar, n − 1 |
| | 5. Covarianza | Breve | 4 | Correlación, medir dos veces a los mismos |
| | 6. De dónde sale 1 − n/N | Completa | 2, 4, 5 | Lohr 2.9 |
| | 7. Sesgo, varianza y error cuadrático medio | Breve | 3, 4 | Estimadores de razón, no respuesta |
| **B. Antes de los experimentos** | 8. Probabilidad condicional | Completa, junto con 10 | 1 | Sesgo de selección |
| | 9. Independencia | Breve | 8 | Asignación al azar |
| | 10. Bayes | Completa, junto con 8 | 8 | Valor p bien leído |
| **C. Antes de estratos y conglomerados** | 11. Esperanza condicional | Breve | 3, 8 | Regresión, estratos |
| | 12. Varianza en dos pisos | Breve | 4, 11 | Muestreo bietápico |
| **D. Antes de pruebas y poder** | 13. Ley de los grandes números | Breve | 3, 4 | Consistencia |
| | 14. Teorema central del límite | Breve | 13 | Intervalos, tamaño mínimo |

La ficha de n − 1 que ya está en el plan se queda donde está, después de «Cuatro varianzas». Le propongo una demostración mejor en la sección 3.4.

### 2.2. El puente exacto hacia el capítulo 2 de Lohr

**Lo comprobado.** El [índice oficial de la tercera edición](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf) lista las secciones, y marca con asterisco la 2.9 y la 2.10. El [prefacio](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/616db849e212d90e307ef812/1634580554847/SDA+Preface.pdf) dice que las secciones con asterisco piden más familiaridad con la probabilidad y que el Apéndice A la repasa. Ese apéndice tiene justo cuatro temas: probabilidad, variables aleatorias y esperanza, probabilidad condicional y esperanza condicional.

**Lo inferido.** No tuve el libro. El contenido de cada sección lo reconstruyo con el índice y con las [diapositivas del capítulo 2 de un curso de la Universidad de Nuevo México](https://math.unm.edu/~luyan/stat472572/chapter2.pdf), que siguen su notación y sus demostraciones pero no numeran secciones.

| Lohr | Qué vas a encontrar | Ficha que lo prepara |
|---|---|---|
| 2.2 Marco | E de un estimador como suma sobre muestras, sesgo, varianza, error cuadrático medio | 1, 3, 4, 7 |
| 2.3 Muestra aleatoria simple | ȳ, S², s² y V(ȳ) = (1 − n/N) S²/n | 4, n − 1, 6 |
| 2.4 Pesos | El peso como inverso de la probabilidad de inclusión | 2 |
| 2.5 Intervalos | La aproximación normal | 14 |
| 2.7 Tamaño de muestra | Despejar n de la varianza | 4, 6 |
| 2.9 Teoría de aleatorización | Zᵢ, su varianza y su covarianza | 2, 5, 6 |
| 2.10 Teoría basada en modelos | Otra lógica: ahí sí el dato es aleatorio | 1, para notar el cambio |

El plan promete que, al terminar el capítulo 1, Gonzalo podrá leer 2.3 a 2.5 y 2.7. **Falta la 2.2**, que es donde se definen esperanza, sesgo y varianza sobre muestras. Con las fichas nuevas también entra la 2.9, que el plan señala como el lugar probable donde se frenó.

**Diccionario para tener al lado del libro**

| Símbolo | Se lee | ¿Cambia de muestra a muestra? |
|---|---|---|
| yᵢ | Lo que gasta el hogar i | No |
| ȳ_U | Promedio de toda la población | No |
| S² | Cuánto se diferencian los hogares, dividiendo entre N − 1 | No |
| V(ȳ) | Cuánto se mueve el promedio entre muestras | No |
| Zᵢ | 1 si el hogar i salió, 0 si no | **Sí** |
| ȳ | Promedio de tu muestra | **Sí** |
| s² | Cuánto se diferencian los hogares de tu muestra | **Sí** |
| V̂(ȳ) | Lo que calculas para V(ȳ) con tu muestra | **Sí** |

**Prueba de salida del tramo A.** Las diapositivas usan una población de ocho valores: 1, 2, 4, 4, 7, 7, 7 y 8. Con muestras de cuatro hay 70 posibles. La tarea es calcular por los dos caminos: el promedio de los 70 promedios es 5, y su varianza es 0.857, igual a (1 − 4/8) × 6.857 / 4. Lo comprobé enumerando las 70.

### 2.3. Qué confusiones están documentadas

| Confusión | Evidencia | Qué hace la app |
|---|---|---|
| Creer que E[X] cambia según la muestra | 5 de 8 estudiantes de ingeniería y ciencias pensaban que E(X) es una función de X. Siete calcularon bien un ejercicio de insesgadez y ninguno pudo explicar qué significaba ([Kim y Fukawa-Connelly, 2019](https://core.ac.uk/download/267592731.pdf)). Muestra muy chica. | Diccionario de arriba, y pedir siempre una frase, no solo el número |
| Mirar la probabilidad de ganar y olvidar cuánto se gana | Fue el error más frecuente en un problema de valor esperado con 63 alumnos de Bachillerato en Cádiz ([Guerrero y otros, 2017](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1145716/Guerrrero2017Evaluacion.pdf)) | Figura con dos dimensiones: dónde cae y cuánto pesa |
| Confundir condicional y conjunta | 33.9 % de quienes fallaron un problema de Bayes, entre 414 estudiantes de Psicología, un mes después de estudiarlo ([Díaz, Ortiz y Serrano, 2007](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1149026/Batanero2008Un_SEIEM_199.pdf)) | Escoger el denominador con el dedo |
| Invertir la condicional | 32.2 % de 90 estudiantes de Matemáticas calculó P(B\|A) cuando se pedía P(A\|B) ([Contreras, 2014](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1217720/Contreras2014ExisteECEE.pdf)) | Las dos preguntas siempre juntas, con su frase |
| Creer que «independientes» es «no pueden pasar a la vez» | Solo 28 % acertó el ítem que las distingue, entre unos 590 estudiantes ([Díaz y de la Fuente, 2007](https://documat.unirioja.es/descarga/articulo/2390531.pdf)) | Ficha 9, con dos distritos |
| Creer que el condicionamiento sigue el orden del tiempo | 20 % y 29 % de aciertos en los dos ítems (mismo estudio) | Un ejemplo que condiciona sobre lo que ocurrió después |
| Rechazar una relación inversa o exigir que sea causal | 42.2 % juzgó mal una asociación inversa, casi siempre como independencia; 213 alumnos preuniversitarios ([Estepa y Batanero, 1995](https://ddd.uab.cat/pub/edlc/02124521v13n2/02124521v13n2p155.pdf)) | La covarianza arranca con un caso negativo |
| No saber la varianza de una suma | La aplicó bien 36.4 % en Ingeniería Civil y 3.2 % en Comercial ([Alvarado y otros, 2013](https://ddd.uab.cat/pub/edlc/edlc_a2013v31n2/edlc_a2013v31n2p75.pdf)) | Es el paso central de la ficha 6 |
| Pensar que el tamaño de muestra da igual | 60 % no distinguió entre n = 15 y n = 150 en un problema con la binomial ([Alvarado y Retamal, 2010](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1157347/Alvarado2010La.pdf)) | Ficha 13: apostar antes de ver |
| Confundir la muestra con la distribución muestral | Con simulador, el razonamiento correcto pasó de 16 % a 72 % entre 141 estudiantes que primero predecían y luego comparaban. En la versión sin predicción, con otros 89, pasó de 22 % a 49 % ([Chance, Garfield y delMas, 2000](https://files.eric.ed.gov/fulltext/ED474052.pdf)) | Modo Estudiar: apuesta primero |

Las dos últimas tocan de cerca a Gonzalo: su libro atribuye la normalidad al «número de muestras», cuando depende del tamaño de cada una.

**Un desacuerdo entre fuentes.** [Binder y otros, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4549558) no encontraron diferencia entre tabla y árbol con 259 escolares alemanes. Los dos estudios citados arriba sí, y grande. La tabla nunca salió perdiendo, así que es la opción segura. El mismo trabajo de Binder da la mejor razón para usar cuentas enteras con figura: así acertó 51 %, contra 2 % con porcentajes y sin figura.

Contar personas ayuda, pero no resuelve solo. Aun con cuentas enteras, 49 % de los participantes de otro estudio las volvió a convertir en probabilidades ([Weber y otros, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/)). Por eso la app no debería ofrecer la fórmula hasta que la cuenta esté hecha.

### 2.4. Cómo lo explican los buenos textos y qué tomaría

- **MIT 18.05** ([lecturas](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_probability.pdf)): presenta la esperanza como promedio ponderado y como centro de masa. Tomaría la balanza. En Bayes compara árbol, tabla de 10 000 personas y símbolos con un mismo ejemplo. En la [lectura de covarianza](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class07-prep-b.pdf) muestra dos variables con covarianza cero que dependen por completo una de otra (X y X²).
- **Blitzstein y Hwang, capítulo 9** ([leído aquí](https://homepages.dcc.ufmg.br/%7Eassuncao/EstatCC/Slides/Blitzstein_Conditional.pdf)): distingue E(Y|A), que es un número, de E(Y|X), que cambia con X. Su ejemplo de esperanza de vida es excelente: lo que le queda a alguien de 30 años no es la esperanza al nacer menos 30. También parte la varianza en «dentro» y «entre», y lo aplica a sortear una ciudad y luego personas.
- **Adhikari, Data 140** ([simetría e indicadoras](https://parthrudesai.com/textbook/content/Chapter_13/04_Symmetry_and_Indicators.html)): obtiene la covarianza entre dos extracciones pensando en un censo. Si entrevistas a todos, el total no varía, y de ahí se despeja. Es la demostración más corta que encontré, y la ficha 6 usa una variante.
- **Berkeley Stat 135** ([clase 3](https://stat135.berkeley.edu/spring-2026/lectures/lecture-3.html)): llega al mismo resultado sumando sobre valores. Son cinco pasos de álgebra que no enseñan nada más. Sirve para contrastar, no para la app.
- **Grinstead y Snell** ([capítulo 6](https://stats.libretexts.org/Bookshelves/Probability_Theory/Introductory_Probability_(Grinstead_and_Snell)/06%3A_Expected_Value_and_Variance/6.01%3A_Expected_Value_of_Discrete_Random_Variables)): el mejor para la historia, con Pascal, Huygens y las tablas de mortalidad que fijaron el precio de las rentas vitalicias. Puede interesarle a Gonzalo por su gusto por la historia económica. Licencia GNU FDL 1.3.

Condiciones de uso: MIT, CC BY-NC-SA 4.0. En la página de Data 140 no vi licencia, así que solo lectura. Las demostraciones y teoremas se pueden explicar con palabras propias.

### 2.5. Qué demostraciones valen la pena

Criterio: que quepa en una pantalla y que enseñe algo que la simulación no puede.

| Demostración | Largo | Por qué sí |
|---|---|---|
| ȳ es insesgada, con indicadoras | 2 líneas | Muestra que solo importa que todos tengan la misma probabilidad |
| Covarianza de las indicadoras | 1 línea | La suma está fija, así que su varianza es cero |
| V(ȳ) = (1 − n/N) S²/n | 4 líneas | Es la fórmula del capítulo 2 |
| s² es insesgada, por pares | 3 líneas | Explica n − 1 sin álgebra |
| Bayes | 2 líneas | Contar el mismo grupo de dos maneras |
| E(Y) = promedio de promedios por grupo | 1 tabla | Prepara estratos |
| Grandes números, con Chebyshev | 2 líneas | Dice qué se acerca a qué |

Dejaría fuera la del límite central (es del capítulo 15) y la versión general de esperanza de una función.

---

## 3. Ejemplos listos para usar

Todos los números salen de cálculo. La Ciudad la reconstruí con el generador de la maqueta: 900 hogares, promedio 21.62 soles, S = 9.02.

### 3.1. Ficha completa: Esperanza (expected value, E[X])

**La idea en una frase.** Es el promedio de todo lo que pudo salir, y cada resultado cuenta según lo probable que es.

**Figura.** Una balanza. Abajo, una regla en soles. Encima, una bola azul por cada muestra posible, puesta donde cae su promedio y con un tamaño proporcional a su probabilidad. El punto de apoyo se mueve hasta que la regla queda horizontal: ese punto es la esperanza. La línea roja marca el promedio real de las cuatro casas.

**Lo que se mueve.** El techo de cada casa, como ahora, y la manera de sortear:

| Botón | Qué parejas pueden salir | Con casas 2, 4, 6 y 8 (real: 5) | Con casas 2, 4, 6 y 12 (real: 6) |
|---|---|---|---|
| Todas las parejas | Las seis, 1/6 cada una | 5 | 6 |
| Solo vecinas | AB, BC y CD, 1/3 cada una | 5 | **5.67** |
| Una cuadra | AB o CD, 1/2 cada una | 5 | 6 |

La segunda fila es el corazón de la ficha. Con las casas de siempre, sortear solo vecinas parece funcionar. Al subir el techo de D se descubre que era casualidad: B y C tienen el doble de chance de salir que A y D.

La tercera sorprende por lo contrario. Hay parejas imposibles, y aun así el centro no falla nunca, porque cada casa sale con probabilidad 1/2.

**Frase que responde a la figura**

- Coincide: «La balanza se apoya justo en el valor real».
- No coincide: «La balanza se apoya en 5.67 y el valor real es 6. A y D salen la mitad de veces que B y C, y nadie lo está compensando».

**Piénsalo antes de verlo.** Los seis promedios posibles son 3, 4, 7, 5, 8 y 9, todos con la misma probabilidad. ¿Puede la esperanza ser 6, si ninguna muestra da 6?

- «Sí»: correcto. Es el punto de equilibrio, no un resultado que tenga que salir.
- «No, tiene que ser uno de los seis»: es la confusión más natural. Un hogar promedio de 3.4 personas tampoco existe, y el promedio sirve igual.
- «Solo si saco muchas muestras»: la esperanza ya está decidida antes de sacar la primera. Repetir solo te deja verla.

**En símbolos.** E[ȳ] = Σ ȳ_s · P(s). Cada símbolo se toca:

- **s** ilumina una muestra.
- **ȳ_s** muestra dónde cae su bola.
- **P(s)** cambia el tamaño de la bola.
- **Σ** las suelta todas sobre la balanza.

**La demostración corta.** Antes del sorteo, ȳ se puede escribir recorriendo *toda* la población, con Zᵢ = 1 si la casa salió y 0 si no:

ȳ = (1/n) Σ Zᵢ yᵢ

Los gastos están fijos, así que solo Z tiene esperanza, y la de una variable de 0 y 1 es su probabilidad, n/N:

E[ȳ] = (1/n) Σ (n/N) yᵢ = ȳ_U

No hizo falta que los datos fueran normales ni que la muestra fuera grande. Solo que todas las casas tuvieran la misma probabilidad de salir.

**Cuándo vale**

- La esperanza de una suma es la suma de las esperanzas, siempre. No hace falta independencia.
- La esperanza de una cuenta curva no es la cuenta de la esperanza. Con las casas 2, 4, 6 y 8, el promedio de 1/gasto es 0.26 y uno dividido entre el gasto promedio es 0.20. Por eso los estimadores de razón tienen un pequeño sesgo.
- Insesgado no significa cerca. Dice dónde está el centro y no cuánto te alejas.

**En tus encuestas.** Si 30 % de los hogares contesta a la primera visita, 50 % a la segunda y 20 % a la tercera, el número esperado de visitas por hogar es 1 × 0.3 + 2 × 0.5 + 3 × 0.2 = 1.9. Para 400 encuestas completas presupuestas 760 visitas. Nadie recibe 1.9 visitas, pero el presupuesto sale de ahí.

**El mismo cálculo en R**

```r
casas  <- c(A = 2, B = 4, C = 6, D = 12)
todas  <- combn(casas, 2)              # las seis parejas
medias <- colMeans(todas)
sum(medias * 1/6)                      # 6, igual a mean(casas)

vecinas <- c(mean(casas[1:2]), mean(casas[2:3]), mean(casas[3:4]))
sum(vecinas * 1/3)                     # 5.67: sesgado

# el arreglo: cada casa pesa 1 / su probabilidad de salir
pi <- c(1/3, 2/3, 2/3, 1/3)
v  <- casas / pi
sum(c(v[1] + v[2], v[2] + v[3], v[3] + v[4]) / 4 * 1/3)   # 6 otra vez
```

Las tres últimas líneas son el estimador de Horvitz-Thompson, que se explica en el capítulo 2. Aquí basta ver que dividir entre la probabilidad arregla el sorteo desigual.

**Ejercicios moviendo la figura**

1. Con «Solo vecinas», encuentra un gasto para D que deje la balanza en el valor real. *Respuesta: 8, y sale de una condición: A + D tiene que ser igual a B + C.*
2. Con «Todas las parejas», intenta que la balanza se aparte de la línea roja. *No se puede.*
3. Con casas 2, 4, 6 y 12, compara «Todas» y «Una cuadra». Las dos centran bien. ¿Cuál elegirías? *«Todas»: su varianza es 4.67 y la de «Una cuadra» es 9. Es lo que cuesta sortear conglomerados.*

**Ejercicios a mano**

1. Tres casas gastan 3, 5 y 10. Lista las muestras de dos y su esperanza. *4, 6.5 y 7.5; la esperanza es 6.*
2. Una pregunta de sí o no tiene 40 % de sí. ¿Cuál es la esperanza de una respuesta codificada 1 y 0? *0.4. La esperanza de una indicadora es su probabilidad.*
3. Un operativo sale bien 9 de cada 10 veces y cuesta 200 soles; si sale mal, cuesta 700. ¿Cuánto presupuestas por operativo? *250 soles.*

**Antes y después.** Se apoya en qué es lo que se sortea. Abre la puerta a insesgado, varianza y peso.

**Dónde leerlo.** Lohr 2.2 y Apéndice A.2. MIT 18.05, clase 4. Grinstead y Snell 6.1, con la historia al final.

### 3.2. Ficha completa: De dónde sale 1 − n/N (finite population correction)

**La idea en una frase.** Cuando un hogar sale sorteado, deja un lugar menos para los demás; esa competencia hace que el promedio se mueva menos.

**Figura.** Una cuadrícula de 4 × 4, una fila y una columna por casa. La diagonal lleva la varianza de cada indicadora, en azul. El resto lleva la covarianza entre dos casas, en blanco con borde. El tamaño de cada cuadrado es el del número. Al lado, las cuatro casas, con las sorteadas en tinta.

**Lo que se mueve.** El tamaño de muestra, de 1 a 4. En cada paso, **cada fila suma cero**. Con n = 2, la diagonal vale 0.25 y las otras tres casillas −0.083: 0.25 − 3 × 0.083 = 0. Con n = 4 todo se apaga, porque ya no hay sorteo.

**Piénsalo antes de verlo.** Sortean dos casas de cuatro y te enteras de que salió la A. ¿Qué probabilidad tiene la B?

- «1/3»: correcto. Queda un solo cupo para tres casas. Antes tenía 1/2.
- «1/2, el sorteo no cambia»: eso pasaría si pudieran repetirse.
- «2/3»: esa es la probabilidad de que *no* haya salido.

**La demostración, en cuatro pasos**

1. **Cada casa.** Zᵢ vale 1 con probabilidad n/N. Su varianza es (n/N)(1 − n/N).
2. **Entre casas.** La suma de todas las Z siempre es n. Algo que no cambia tiene varianza cero. La varianza de una suma junta las varianzas y las covarianzas: N · Var(Z) + N(N − 1) · Cov = 0. Se despeja **Cov = −Var(Z) / (N − 1)**.
3. **El promedio.** Mide los gastos desde el centro: dᵢ = yᵢ − ȳ_U. Eso no cambia la varianza y hace que las d sumen cero. Entonces la suma de los productos cruzados es −Σdᵢ², y

   V(ȳ) = (1/n²) · Var(Z) · [Σdᵢ² + Σdᵢ² / (N − 1)] = (1/n²) · Var(Z) · N · S²

4. **Reemplaza** Var(Z) y simplifica: **V(ȳ) = (1 − n/N) · S² / n**.

El factor 1 − n/N viene entero del paso 1: es la probabilidad de *no* salir. Y S² divide entre N − 1 porque así la fórmula queda limpia.

En las diapositivas del curso, la covarianza se calcula con E[ZᵢZⱼ] = (n/N) · (n − 1)/(N − 1), y el resultado es el mismo. El atajo del paso 2 es una variante mía de la idea del censo de Data 140. Conviene mostrar las dos rutas, porque la del libro parece ser la primera.

**Cuándo vale**

- Solo en muestra aleatoria simple sin repetir.
- Si la población es enorme, el factor es casi 1. Con 1200 encuestas en un país de 30 millones vale 0.99996. Por eso el margen de error no depende del tamaño del país.
- Pesa cuando encuestas una parte grande: a 100 de 900, el error estándar baja 6 %; a 400 de 900, baja 25 %.

**En tus encuestas.** En una facultad de 900 estudiantes, 400 respuestas dan bastante más precisión que 400 respuestas en Lima. Vale para los estudios dentro de la universidad, siempre que los 400 hayan salido por sorteo.

**El mismo cálculo en R**

```r
y <- c(2, 4, 6, 8); N <- length(y); n <- 2
S <- combn(N, n)                                  # las seis muestras
Z <- apply(S, 2, function(s) as.numeric(1:N %in% s))  # filas: casas

C <- (Z - n/N) %*% t(Z - n/N) / ncol(S)           # la cuadrícula
C                # diagonal 0.25, resto -0.083
rowSums(C)       # ceros

sum(outer(y, y) * C) / n^2        # 1.67, sumando toda la cuadrícula
(1 - n/N) * var(y) / n            # 1.67, con la fórmula
```

**Ejercicios moviendo la figura**

1. ¿Con qué n es más grande la diagonal? *Con 2, la mitad: es cuando menos sabes quién saldrá.*
2. Pasa de 3 a 4. ¿Qué queda de V(ȳ)? *Nada. Es un censo.*
3. Haz iguales las cuatro casas. ¿Se apaga la cuadrícula? *No: el sorteo sigue ocurriendo. Lo que se vuelve cero es S².*

**Ejercicios a mano**

1. N = 5 y n = 2. Var(Z) y la covarianza. *0.24 y −0.06. La fila suma 0.24 − 4 × 0.06 = 0.*
2. Casas 2, 4, 6 y 12, con S² = 18.67. V(ȳ) para n = 2, 3 y 4. *4.67, 1.56 y 0.*
3. La Ciudad: N = 900, S = 9.02. Error estándar con n = 100. *0.85.*

**Antes y después.** Se apoya en indicadora, varianza y covarianza. Abre la puerta a Lohr 2.9 y al capítulo 5: esta cuadrícula es una matriz de covarianzas.

**Dónde leerlo.** Lohr 2.3 y 2.9. Data 140, sección 13.4.

### 3.3. Ficha completa: Condicional y Bayes (P(A|B))

Conviene una sola ficha con dos momentos. Bayes es la misma tabla leída en la otra dirección.

**La idea en una frase.** Condicionar es cambiar entre quiénes divides.

**Figura.** La Ciudad a la izquierda. A la derecha, la tabla, con los hogares que gastan menos de 16 soles al día:

| | Menos de 16 | 16 o más | Total |
|---|---|---|---|
| Distrito 1 | 158 | 67 | 225 |
| Distrito 2 | 100 | 125 | 225 |
| Distrito 3 | 6 | 219 | 225 |
| Distrito 4 | 0 | 225 | 225 |
| **Total** | **264** | **636** | **900** |

**Lo que se mueve.** Primero tocas una casilla (el numerador) y luego su total de fila, de columna o el general. La Ciudad apaga a todos los que quedaron fuera del denominador. La misma casilla, 158, da tres respuestas:

| Divides entre | Resultado | Cómo se dice |
|---|---|---|
| 225 (el distrito) | 70 % | De los hogares del distrito 1, 70 % gasta menos de 16 |
| 264 (los de gasto bajo) | 60 % | De los hogares de gasto bajo, 60 % vive en el distrito 1 |
| 900 (todos) | 18 % | 18 % de la ciudad cumple las dos cosas |

La frase se arma sola y **siempre empieza por el denominador**: «De los…». Es el hábito que evita el error de la sección 7.5 del libro.

**Piénsalo antes de verlo (Bayes en control de calidad).** Datos inventados. Un estudio tiene 1000 encuestas y 40 tienen problemas serios. Tu alerta automática detecta 90 % de las malas y también marca, por error, 10 % de las buenas. Se enciende para una encuesta. ¿Qué tan probable es que sea mala?

- «Cerca de 90 %»: esa es la otra pregunta, cuántas malas detecta.
- «Cerca de 27 %»: correcto.
- «4 %»: es lo que sabías antes de la alerta. Ya tienes un dato nuevo.

| | Alerta | Sin alerta | Total |
|---|---|---|---|
| Mala | 36 | 4 | 40 |
| Buena | 96 | 864 | 960 |
| **Total** | **132** | 868 | 1000 |

36 de 132 es 27 %. La alerta sirve, porque subió la sospecha de 4 % a 27 %. Pero tres de cada cuatro encuestas marcadas están bien, así que justifica volver a llamar y no anular ni acusar al encuestador.

**En símbolos.** El 36 se puede contar de dos maneras: desde las malas (40 × 0.9) o desde las alertas (132 × la respuesta). Igualarlas es el teorema:

P(mala | alerta) = P(alerta | mala) · P(mala) / P(alerta)

**Cuándo vale**

- El denominador no puede ser cero.
- No hay orden en el tiempo: se puede preguntar por lo que pasó antes sabiendo lo que pasó después. La encuesta ya era mala cuando sonó la alerta.
- P(A|B) y P(B|A) solo coinciden cuando A y B son igual de frecuentes, o cuando nunca ocurren juntos.

**En tus encuestas.** Con el valor p ocurre lo mismo. Es P(datos así de raros | no hay efecto), y se suele leer como P(no hay efecto | datos). En una revisión, 53 % de 436 estudiantes escogió la lectura invertida del nivel de significancia ([Castro Sotos y otros, 2007](https://lirias.kuleuven.be/retrieve/5539)).

**El mismo cálculo en R**

```r
t <- matrix(c(36, 96, 4, 864), 2,
            dimnames = list(c("mala", "buena"), c("alerta", "sin")))
prop.table(t, 1)["mala", "alerta"]   # 0.90, divide entre la fila
prop.table(t, 2)["mala", "alerta"]   # 0.27, divide entre la columna
prop.table(t)["mala", "alerta"]      # 0.036, divide entre todos
```

El segundo argumento de `prop.table` es el denominador. Con dplyr, lo decide el último `group_by`.

**Ejercicios moviendo la figura** (reglas para la frecuencia, la detección y la falsa alarma)

1. Sube las malas de 4 % a 20 %. *La respuesta pasa de 27 % a 69 %, con la misma alerta.*
2. Vuelve a 4 % y baja la falsa alarma a 2 %. *65 %. Ayuda mucho más que mejorar la detección.*
3. Lleva la detección a 100 %, con falsa alarma de 10 %. *Solo 29 %.*

**Ejercicios a mano**

1. ¿Qué porcentaje de hogares con gasto bajo vive en el distrito 2? *100 de 264, 38 %.*
2. Una segunda revisión, independiente y con las mismas tasas, también marca la encuesta. *32.4 de 42, 77 %. Solo si de verdad son independientes; si las dos miran la duración, no lo son.*
3. Contesta 20 % de los jóvenes y 50 % de los adultos, y los jóvenes son 40 % de la población. ¿Qué parte de tus respuestas es de jóvenes? *8 de 38, 21 %. Es la razón de ser de los pesos por no respuesta.*

**Antes y después.** Se apoya en contar. Abre la puerta a independencia, sesgo de selección y no respuesta.

**Dónde leerlo.** Lohr, Apéndice A.3. MIT 18.05, clase 3, sección 7.1.

### 3.4. Las fichas breves

**1. Qué es lo que se sortea.** El experimento no es «cuánto gasta un hogar», sino «qué conjunto de hogares me tocó». Con cuatro casas y muestras de dos hay seis resultados. *Ejemplo:* si repites una encuesta mañana con el mismo cuestionario, las opiniones pueden ser las mismas y tu número saldrá distinto. *Aviso para Lohr 2.10:* el enfoque de modelos cambia esta regla y trata el gasto como aleatorio.

**2. Sorteado o no (indicator variable, Zᵢ).** Un interruptor por hogar: 1 si salió, 0 si no. Su esperanza es la probabilidad de salir, y su varianza es p(1 − p). *Ejemplo:* la proporción de una encuesta es un promedio de unos y ceros, así que todo lo de medias vale para porcentajes. *Confusión:* creer que Zᵢ dice algo del hogar. Dice algo del sorteo. *Peso:* si un hogar sale con probabilidad 1/9, cuando sale habla por 9.

**4. Cuatro varianzas.** Con las casas 2, 4, 6 y 8 y muestras de dos:

| | Mide | Vale | ¿La conoces en campo? |
|---|---|---|---|
| S² | Cuánto se diferencian las casas | 6.67 | No |
| s² | Lo mismo, dentro de tu muestra | 2, 8, 18, 2, 8 o 2; en promedio, 6.67 | Sí |
| V(ȳ) | Cuánto se mueve el promedio entre muestras | 1.67 | No |
| V̂(ȳ) | Lo que calculas para la anterior | 0.5, 2, 4.5, 0.5, 2 o 0.5; en promedio, 1.67 | Sí |

El error estándar es la raíz de la tercera o, en campo, de la cuarta. Hay una quinta que conviene nombrar una vez: dividir entre N da 5, y Lohr no la usa. La maqueta dice que la varianza «promedia» las distancias y luego muestra 6.67; falta avisar que divide entre N − 1.

**Demostración para la ficha de n − 1.** La varianza también se puede calcular comparando casas de a dos, sin usar el promedio: toma cada pareja, eleva al cuadrado su diferencia, divide entre 2 y promedia. Con las seis parejas de la población sale 6.67, que es S². Con las parejas de tu muestra sale s². Como toda pareja tiene la misma probabilidad de caer en la muestra, en promedio s² da S². Ahí está el n − 1: con n casas, cada una se compara con las otras n − 1. Encaja con los cuadrados que la maqueta ya dibuja, y vale para cualquier n (lo comprobé también con 7 casas y muestras de 3).

**5. Covarianza (covariance).** Multiplica cuánto se aleja cada variable de su promedio, y promedia esos productos. Positiva si se alejan hacia el mismo lado, negativa si van al revés. *Ejemplo a mano:* hogares de 1, 2, 4 y 5 personas gastan 2, 4, 6 y 8. La covarianza es 3.5 y la correlación, 0.99. *Para qué sirve:* Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y), y al restar, el signo cambia. *En tus encuestas:* mides a 400 personas antes y después, con desviación 20 y correlación 0.6. El error estándar del cambio es 0.89. Con dos muestras distintas de 400 sería 1.41. *Confusión:* covarianza cero no es independencia; solo dice que no hay relación en línea recta.

**7. Sesgo, varianza y error cuadrático medio (MSE).** ECM = varianza + sesgo². *Ejemplo:* con «Solo vecinas» y casas 2, 4, 6 y 12, la varianza es 6.22, el sesgo es −0.33 y el ECM es 6.33. *En tus encuestas:* una muestra enorme por internet tiene varianza casi nula y puede tener un sesgo grande. Más casos no lo arreglan.

**9. Independencia (independence).** Saber una cosa no cambia la probabilidad de la otra. *Prueba en la tabla:* 29 % de la ciudad gasta menos de 16, pero en el distrito 1 es 70 %. Gasto y distrito no son independientes. *Confusión:* un hogar no puede estar en el distrito 1 y en el 4 a la vez. Eso no los hace independientes, sino todo lo contrario: si sabes que está en el 1, la probabilidad del 4 cae de 25 % a cero. *Corrige* la definición de la sección 7.4.2 del libro.

**11. Esperanza condicional (conditional expectation).** El promedio dentro de cada grupo. Cambia según el grupo, y si promedias esos promedios con el peso de cada uno, vuelves al total. *Ejemplo:* los cuatro distritos promedian 12.5, 17.1, 25.2 y 31.7, y como tienen el mismo tamaño, su promedio es 21.6. *En tus encuestas:* si entrevistas a 40, 40, 10 y 10 hogares y promedias sin pesos, tu esperanza es 17.5. No es mala suerte, está así desde el diseño. *Conexión:* una regresión es esto mismo, el promedio de Y para cada X, y él ya lo explica en su capítulo 11 sin nombrarlo.

**12. Varianza en dos pisos (law of total variance).** La varianza total es la de adentro de los grupos más la que hay entre grupos. *Ejemplo:* en La Ciudad, con distritos, 26.3 adentro y 55.0 entre ellos suman 81.3. Estratificar borra la segunda parte; por eso ayuda tanto. *En aulas o manzanas, con 100 encuestas:*

| Diseño | Error estándar |
|---|---|
| 4 manzanas completas | 3.80 |
| 10 manzanas, 10 hogares en cada una | 2.19 |
| 20 manzanas, 5 en cada una | 1.26 |
| 25 manzanas, 4 en cada una | 0.98 |
| 100 hogares sin agrupar | 0.85 |

Verifiqué los cuatro primeros con 40 000 simulaciones cada uno. Es la mejor dinámica del tramo C: mismas encuestas, solo cambia el reparto. *Aviso:* dos vecinos de manzana tienen correlación 0.77 en La Ciudad, bastante más de lo que se suele ver en encuestas reales. Exagera el efecto a propósito, y hay que decirlo.

**13. Ley de los grandes números (law of large numbers).** Al crecer la muestra, es cada vez más raro que el promedio caiga lejos del real. *Ejemplo:* la probabilidad de quedar a menos de 1 sol es 42 % con 25 hogares, 76 % con 100 y 99.7 % con 400. *Demostración:* la probabilidad de alejarse más de una distancia c es a lo sumo V(ȳ)/c², y V(ȳ) baja con n. *Confusiones:* no compensa una mala racha, la diluye. Y no arregla el sesgo: con un mal marco, te acercas con seguridad al número equivocado.

**14. Teorema central del límite (central limit theorem).** La *forma* de la montaña de promedios se parece a una campana cuando *cada muestra* es grande, aunque los datos sean torcidos. *Separación útil:* la esperanza dice dónde está el centro, la varianza dice el ancho y este teorema dice la forma. Las dos primeras valen para cualquier n. *Cuánto es grande:* depende de lo torcido. La regla de Cochran pide n mayor que 25 veces la asimetría al cuadrado ([Statistics Canada, 2024](https://www150.statcan.gc.ca/n1/pub/12-001-x/2024002/article/00001-eng.htm)). Calculé la cobertura exacta del intervalo «del 95 %» para proporciones:

| Proporción | n = 30 | n = 100 | n = 400 | n que pide la regla |
|---|---|---|---|---|
| 50 % | 95.7 % | 94.3 % | 94.9 % | No aplica, no hay asimetría |
| 10 % | 80.9 % | 93.2 % | 94.9 % | 178 |
| 5 % | 78.2 % | 87.7 % | 92.7 % | 427 |
| 3 % | 59.7 % | 80.2 % | 94.6 % | 760 |
| 1 % | 26.0 % | 63.3 % | 90.7 % | 2426 |

La cobertura sube a saltos, no en línea recta. *En tus encuestas:* un «n mayor que 30» sirve para mitades y no para un partido con 3 %. *Para poblaciones finitas* el teorema existe con sus propias condiciones, de Hájek ([Li y Ding](https://arxiv.org/pdf/1610.04821)): que n y lo que queda sin entrevistar sean grandes y que ningún hogar domine el total.

### 3.5. Prueba de entrada del bloque

Las opciones falsas salen de la sección 2.3.

1. **E[ȳ] = 21.6 en La Ciudad. Sacas otra muestra. ¿Qué pasa con E[ȳ]?** *No cambia.* / Cambia un poco. / Se acerca al real. → Ficha 3
2. **Sortean 2 de 4 casas y salió la A. ¿La B?** *1/3.* / 1/2. / 1/4. → Ficha 6
3. **70 % de los hogares del distrito 1 gasta poco. ¿Qué parte de los que gastan poco vive ahí?** *No se sabe sin más datos.* / 70 %. / 30 %. → Ficha 8
4. **«Vive en el distrito 1» y «vive en el distrito 4» son:** *Dependientes.* / Independientes. / Depende del tamaño. → Ficha 9
5. **Quieres que la montaña de promedios se parezca más a una campana. ¿Qué aumentas?** *Los hogares por muestra.* / Las muestras que sacas. / Las dos por igual. → Ficha 14

### 3.6. Textos del índice que cambiaría

| Entrada | Texto propuesto |
|---|---|
| Esperanza | El promedio de todo lo que pudo salir, con cada resultado pesando según su probabilidad. En muestreo, lo que pudo salir son las muestras. |
| Varianza de la población (S²) | Cuánto se diferencian los hogares entre sí. Lohr divide entre N − 1. |
| Varianza de un estimador, V(ȳ) | Cuánto se mueve el resultado de una muestra a otra. Su raíz es el error estándar. |
| Probabilidad condicional | La proporción que queda cuando divides solo entre los que cumplen una condición. |
| Teorema de Bayes | Cómo pasar de P(alerta \| mala) a P(mala \| alerta): hace falta saber cuántas malas hay. |

Faltan en el índice: variable indicadora, sesgo, error cuadrático medio, independencia, distribución muestral, esperanza condicional, ley de los grandes números y corrección por población finita.

---

## 4. Lo que conviene descartar

- **Empezar por dados, monedas y urnas.** Obligan a traducir dos veces. Cuatro casas y 1000 encuestas hacen el mismo trabajo. Un solo dado, si acaso, para la historia.
- **El árbol como figura principal de Bayes.** Fue la peor de las cinco en 2019 y la peor de las cuatro en 2020.
- **Definir la esperanza como «el promedio si repites infinitas veces».** Eso es la ley de los grandes números, una consecuencia. Lohr la define sobre las muestras posibles, y con cuatro casas son seis, no infinitas.
- **Diagramas de Venn para independencia.** Dos círculos separados se leen como «no tienen que ver», que es la confusión que queremos evitar. Lo digo por criterio propio, no por un estudio.
- **La demostración del límite central y las integrales.** Van al capítulo 15 y al 11.
- **La regla «n mayor que 30» sin apellido.** Falla con proporciones chicas (tabla de la ficha 14).
- **Más de tres fichas completas en este bloque al inicio.** Diez breves y tres completas ya dan un buscador útil sin retrasar el capítulo 1.

---

## 5. Qué no pude comprobar y qué decide Gonzalo

**Límites de esta investigación**

- **No leí el libro de Lohr.** El puente se arma con su índice, su prefacio y las diapositivas de un curso. Antes de escribir los números de sección en la app, hay que revisarlos con el libro abierto. Las ediciones anteriores pueden numerar distinto.
- **Las fuentes las leí con un lector que extrae el texto de cada página.** No vi las figuras, y las cifras de los estudios no las repasé a ojo sobre el original. Al intentar revisar uno de ellos en el navegador, PubMed Central pidió probar que era humano y lo dejé ahí.
- **Dos textos prometedores no se abrieron:** el manual de esperanza para muestristas del servicio de estadística agrícola de Estados Unidos (NASS) y la introducción a la probabilidad de Luis Rincón, de la UNAM. El segundo sería el mejor candidato en español para leer al lado. Su [curso intermedio](https://www.cimat.mx/~pabreu/LuisRincon.pdf) sí abre, pero es más avanzado, no vi su licencia y trae una errata en la definición de condicional.
- **La mayoría de los estudios son con escolares o universitarios de primeros años,** no con profesionales que ya usan estadística. Las confusiones orientan; no describen a Gonzalo.
- **Dos enlaces son copias en sitios de terceros:** el capítulo de Blitzstein y Hwang está en la página de un curso de la UFMG, y la sección de Data 140, en la de un estudiante. Sirvieron para leer; la app debería enlazar las páginas oficiales.
- **La regla de Cochran** la leí en Statistics Canada. No pude abrir la versión corregida de Sugden, Smith y Jones, que sería la adecuada para muestras chicas.

**Lo comprobado con código.** Las esperanzas, varianzas, covarianzas y coberturas las calculé enumerando o con fórmula exacta. Las probabilidades de la ficha 13 son de 20 000 simulaciones. Los bloques de R de este informe corrieron en R 4.3.3 y dan los números que dicen.

**Lo que le toca decidir a Gonzalo**

1. **¿Las demostraciones a la vista o detrás de un botón?** Recomiendo a la vista en modo Estudiar y plegadas en modo Consultar.
2. **¿Qué edición de Lohr tiene?** Define todos los números de sección.
3. **¿Este bloque antes de construir el resto del capítulo 1?** Recomiendo que sí: esperanza primero, luego «De dónde sale 1 − n/N», y recién entonces error estándar.
