# 04. Muestreo base

Investigación para la propuesta de Alejandría. 22 de diciembre de 2026 (hora de Lima).
Cubre muestra aleatoria simple, probabilidades de inclusión, pesos, sistemático, estratos y afijación, conglomerados, correlación intraclase, efecto de diseño, razón y Horvitz-Thompson. El muestreo en etapas en detalle, la calibración, la falta de respuesta, Rao-Scott y el cubo son del informe 05.

**En una frase:** el capítulo 2 debería empezar por la probabilidad de inclusión y el peso, y toda la parte de muestreo debería girar alrededor de un solo contraste: *el peso corrige hacia dónde apunta la estimación; el diseño decide cuánto baila*.

Los números de La Ciudad salen de su código real en la maqueta. Los calculé en JavaScript y repetí en R (paquete `survey`) los del error por manzanas, la correlación intraclase, la mudanza y el código de las fichas.

---

## 1. Lo que cambiaría en la propuesta

| # | Cambio concreto | Por qué | Esfuerzo |
|---|---|---|---|
| 1 | **Partir el capítulo 2 en dos bloques, sin renumerar.** 2A «Probabilidades y pesos» y 2B «Estratos y conglomerados». El 2A se puede leer apenas termina el capítulo 1. | Hoy un solo capítulo carga pesos, estratos, conglomerados, intraclase, efecto de diseño, Horvitz-Thompson y Neyman. El 2A solo pide la esperanza y promedios ponderados. La covarianza recién hace falta en el 2B. | Bajo |
| 2 | **Agregar al laboratorio la misma muestra con el mismo peso y distinto error.** En La Ciudad, simple, por distritos, por manzanas y sistemática dan a todos π = 1/9 y peso 9. El error estándar va de 0.34 a 3.80 soles. | Es la prueba más corta de que ponderar no arregla el diseño, y usa lo que la maqueta ya tiene. En una revisión de 145 trabajos, 54.5 % usó los pesos y solo 7.6 % tomó en cuenta el diseño al calcular el error (hallazgo B1). | Bajo |
| 3 | **Dar a La Ciudad un mando de «mudanza»** que cambie hogares de sitio sin cambiar su gasto. | Hoy la correlación intraclase de La Ciudad es 0.77. En encuestas reales suele estar entre 0.03 y 0.20, y en escuelas peruanas entre 0.35 y 0.45. Con 0.77, cuatro manzanas completas valen 5 entrevistas: impresiona, pero enseña una magnitud falsa. | Medio |
| 4 | **Una ficha completa de peso, con los bloques ensanchados.** Cada hogar entrevistado se ensancha hasta ocupar el suelo de los hogares que representa. El volumen es el total estimado. | Convierte Horvitz-Thompson en algo que se ve. Sirve igual para la media ponderada: es el nivel al que queda el agua. | Medio |
| 5 | **Fijar una notación única antes de escribir fichas** (sección 3.2). N y n siempre son hogares; C y c, conglomerados; b, entrevistas por conglomerado. | La letra *m* significa «número de conglomerados» en el INE de España y en la ENDES, y «entrevistas por conglomerado» en CEPAL. Es una causa concreta de perderse al pasar de un texto a otro. | Bajo |
| 6 | **Separar deff y deft en la ficha de efecto de diseño, con un aviso sobre la ENDES.** | La ENDES publica como «efecto del diseño (EDIS)» un cociente de errores estándar, que es el deft. Usarlo como deff infla la muestra efectiva: 40 % en un ejemplo que verifiqué y el doble en otro. | Bajo |
| 7 | **Corregir tres textos de la maqueta** (sección 3.7) y la tabla que une Lohr con la app. | Un texto confunde «todos entran por igual» con muestra aleatoria simple, y el índice dice que el efecto de diseño siempre aumenta la varianza. | Bajo |
| 8 | **Dos variantes de La Ciudad:** con lotes vacíos (manzanas de distinto tamaño) y con casas de esquina más ricas. | Con todas las manzanas iguales no se puede mostrar para qué sirve la razón, y sin un patrón repetido no se ve el riesgo del sistemático. | Medio |

---

## 2. Hallazgos con su evidencia

Marco **[leído]** lo que vi en la página enlazada, **[calculado]** lo que comprobé con código e **[inferido]** lo que es conclusión mía.

### A. Cómo lo enseñan los textos y cursos

**A1. Hay dos órdenes, y se diferencian en cuándo aparece π. [leído]**

| Fuente | Orden |
|---|---|
| [Lohr, 3.ª ed., índice oficial](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf) | Simple (2.3), **pesos (2.4)**, sistemático (2.8); estratos y sus pesos (3, 3.3); razón (4); conglomerados (5); probabilidades desiguales (6); efecto de diseño (7.4) |
| [Penn State, STAT 506](https://online.stat.psu.edu/stat506/index) | Simple, tamaño, **probabilidades desiguales y Horvitz-Thompson (lección 3)**, razón, regresión, estratos, conglomerados y sistemático, etapas |
| [Posgrado de la UNAM](https://matematicas.posgrado.unam.mx/wp-content/uploads/2024/06/Tecnicas-de-muestreo_obligatorio.pdf) | Simple, razón y regresión, estratos, sistemático, conglomerados y bietápico, proporcional al tamaño, efectos de diseño, encuestas complejas |
| [ITAM, temas selectos](https://estadistica.itam.mx/sites/default/files/est-24123temasselecmuestreo.pdf) | Enfoque de diseño, totales y probabilidades desiguales; conglomerados; estratos; errores estándar |
| [INE de España, diseño de encuestas de hogares](https://www.ucm.es/data/cont/docs/1619-2018-06-14-17.pdf) | Tipos de muestreo, estratos y tamaño, selección, π por etapas, Horvitz-Thompson, ajuste por no respuesta, calibración |

El orden clásico deja π para el final y trata cada diseño como una receta distinta. Penn State la pone en la tercera lección. Lohr adelanta el peso al capítulo 2, pero deja la teoría de probabilidades desiguales para el 6.

**Recomendación [inferido]:** tomar lo mejor de ambos. Primero π y peso, con aritmética de cuatro casas; la varianza de Horvitz-Thompson con probabilidades conjuntas queda como nota. Para alguien que ya diseña encuestas, π es la pieza que une todo lo que hace.

**A2. Dato útil para Gonzalo [leído]:** el temario de la UNAM cita la edición en español de Lohr, *Muestreo: Diseño y Análisis* (Thomson, 2000). Es anterior a la que usa el plan, así que las secciones pueden no coincidir.

**A3. Una ciudad ficticia para enseñar muestreo ya se probó, y funcionó. [leído]** [StatVillage (Schwarz, 1997)](https://jse.amstat.org/v5n2/schwarz.html) es un pueblo de 128 manzanas de 8 viviendas con datos del censo canadiense, y tiene una versión de 36 manzanas, el mismo número que La Ciudad. Lo que cuenta su autor sirve para la app:
- Lo más útil fue ver cuánto variaban las estimaciones entre una muestra y otra.
- Algunos alumnos analizaron muestras por conglomerados con fórmulas de muestra simple.
- En un pueblo pequeño, muchos propusieron censarlo.
- Elegir viviendas dispersas costaba muchos más clics que elegir manzanas, y así el costo de campo se sentía.

De ahí sale una idea para el laboratorio: mostrar junto al error **cuántas manzanas hay que visitar**. Cien hogares al azar obligan a recorrer casi todas; cuatro manzanas, solo cuatro.

### B. Confusiones de quien ya diseña encuestas

**B1. «Ya puse los pesos, así que el análisis está bien.» [leído]** [West, Sakshaug y Aurelien (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4927119) revisaron 145 productos hechos con encuestas de científicos e ingenieros de Estados Unidos: 54.5 % usó los pesos, y 7.6 % consideró estratos o conglomerados al estimar la varianza. Es una muestra de un solo sistema de encuestas, así que ilustra el problema y no mide a todos los investigadores.

En La Ciudad se ve así **[calculado]**: con cuatro manzanas completas y la fórmula de muestra simple, el intervalo «al 95 %» atrapa el valor real **31 de cada 100 veces**. Con la fórmula correcta (entre manzanas, t con 3 grados de libertad), 93.

**B2. «Representativa es que todos tengan la misma probabilidad.»** El libro de Gonzalo lo dice así en 4.4.1, según las notas de la lectura completa. La teoría pide menos: que nadie tenga probabilidad cero y que se conozca. [Tillé y Wilhelm](https://libra.unine.ch/bitstreams/8056da12-95b0-4730-a517-856c4f3e4fc1/download) (capítulo 2 de esa tesis) consideran engañosa la palabra «representatividad» y recomiendan dar más probabilidad a las unidades que más aportan a la varianza. **[leído]**

**B3. «Si todos tienen la misma probabilidad, es una muestra aleatoria simple.»** Falso. Los cuatro diseños de La Ciudad dan 1/9 a todos. Lo que cambia es qué grupos pueden salir juntos. **[calculado]**

**B4. Efecto de diseño: ¿varianzas o errores estándar?** El [apéndice B de la ENDES 2016](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1433/pdf/ApendiceB.pdf) (p. 480) define EDIS = EE / EEmas. En [CEPAL](https://repositorio.cepal.org/server/api/core/bitstreams/feb8c8be-6434-41f2-8fd9-f12f71a0739a/content) y en el [manual de Naciones Unidas](https://unstats.un.org/unsd/demographic/sources/surveys/Handbook23June05.pdf), el efecto de diseño es un cociente de varianzas; el manual llama *deft* al de errores estándar. **[leído]**

Lo confirmé con el cuadro urbano (p. 484): anemia en niños 0,301, con 13 664 casos y EDIS 1,399. El intervalo publicado solo cuadra si EDIS es cociente de errores. **[calculado]**
- Bien leído: deff = 1.399² = 1.96, y los 13 664 casos valen unos **6 981**.
- Leído como deff: parecerían 9 767, un 40 % más.
- En «sector público como fuente del método» (EDIS 2,002; 10 853 casos), 2 708 contra 5 421: el doble.

No vi si las ediciones recientes de la ENDES conservan esa definición. Tampoco encontré una tabla de efectos de diseño de la ENAHO.

**B5. «Mi encuesta tiene un efecto de diseño de 1.5.»** No es de la encuesta, es de cada variable. En ese mismo cuadro urbano el EDIS va de 1,114 (peso para talla) a 3,061 (esterilización masculina). Al cuadrado, de **1.24 a 9.37** en la misma encuesta. **[leído y calculado]**

**B6. «Los conglomerados son menos precisos porque no son representativos.»** También aparece en el libro. La razón es otra: los vecinos se parecen y repiten información. Lo mejor es que **las mismas manzanas** pueden ayudar o estorbar según cómo se usen. **[calculado]**

| Uso de las 36 manzanas | Hogares | Error estándar |
|---|---|---|
| Como estratos: 3 hogares en cada una | 108 | 0.39 |
| Sin mirarlas: muestra simple | 108 | 0.81 |
| Como conglomerados: 4 completas | 100 | 3.80 |

La homogeneidad por dentro es una ventaja si visitas todos los grupos y un problema si visitas unos pocos.

**B7. «Hace falta encuestar un porcentaje de la población.»** En [un curso con 30 alumnos (Smith, 2004)](https://jse.amstat.org/v12n2/smith.html), 53 % aceptaba al inicio que la muestra debe ser al menos el 10 % de la población; tras simular, 73 % lo rechazó. **[leído]** Es una pregunta buena para el capítulo 1.

**B8. «Con cuotas también pondero por el inverso de la probabilidad.»** En la última etapa por cuotas no hay una probabilidad conocida. [LAPOP Perú 2014](https://lapop.app.vanderbilt.edu/datasets/resources/single/per_2014_ti_eng_p.pdf) seleccionó 125 unidades primarias, entrevistó en grupos de 6 con cuotas de sexo y edad, y asigna peso 1 a todos. La [guía de Naciones Unidas](https://unstats.un.org/unsd/demographic/meetings/egm/Sampling_1203/docs/no_2.pdf) trata las cuotas como método no probabilístico. **[leído]** La ficha de peso debe decirlo sin rodeos: ahí el peso es un supuesto, no una consecuencia del sorteo.

**B9. «1 + cv² de los pesos es lo que pierdo.»** Esa cuenta de Kish vale cuando el peso no tiene relación con lo que mides. [Spencer (2000)](https://www150.statcan.gc.ca/n1/en/catalogue/12-001-X20000025533) y [Kalton, Brick y Lê](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_6.pdf) lo advierten. **[leído]**

### C. Cuánto se parecen los vecinos de verdad

| Contexto | Correlación intraclase | Fuente [leído] |
|---|---|---|
| Muchas variables de hogares | 0.03 a 0.05 | [Naciones Unidas, cap. VI](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_6.pdf) |
| Consumo total mensual, Laos y Camboya | 0.07 a 0.21 | [Naciones Unidas, cap. VII](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_7.pdf) |
| Logro escolar en Perú, 3.º y 6.º de primaria | **0.35 a 0.45** | [Gutiérrez, cap. 5](https://bookdown.org/hagutierrezro/TRI/tamano-de-muestra.html) |
| La Ciudad, como está hoy | **0.77** | calculado |

Perú tiene el valor más alto de los 15 países de esa tabla en las cinco pruebas. El nombre del estudio está tapado en la página; por la descripción parece el TERCE de la UNESCO **[inferido]**. Es muy pertinente para Gonzalo, que ya muestreó aulas: con 0.45 y 35 alumnos por escuela, el efecto de diseño es 16.3. Eso es para rendimiento; la opinión de estudiantes puede parecerse mucho menos, y no encontré valores peruanos.

El [capítulo VII](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_7.pdf) advierte que estos valores no se trasladan bien de un país a otro.

### D. Dos versiones de La Ciudad

El plan pide bases por distrito de 12, 18, 24 y 36 con efectos normales. La maqueta usa 13, 18, 25 y 32 con efectos uniformes. Por eso el plan dice «casi 5» de error por manzanas y la maqueta, 3.80. Conviene quedarse con la maqueta, que ya funciona, y corregir el texto de arranque.

---

## 3. Ejemplos listos para usar

### 3.1 Las diez fichas del capítulo 2

**2A. Probabilidades y pesos** (después del capítulo 1)

| Ficha | Lo que ves | Lo que cambias | La idea |
|---|---|---|---|
| 1. Probabilidad de inclusión, π. *Completa* | Las muestras posibles de cuatro casas; cada casa se llena según en cuántas aparece | Qué muestras permites y con qué probabilidad | Tu diseño es la lista de muestras que pueden salir. π se lee de esa lista |
| 2. Peso. *Completa, escrita en 3.4* | Los bloques elegidos se ensanchan hasta cubrir la ciudad | El reparto de las cien entrevistas | Cada entrevistado habla por 1/π hogares |
| 3. Horvitz-Thompson. *Breve* | Una sola casa sorteada estima el total | Las probabilidades de cada casa | Siempre es insesgado; solo es preciso si π sigue a lo que mides |
| 4. Razón. *Breve* | La Ciudad con lotes vacíos y seis manzanas | Dividir entre N o entre los hogares que salieron | Cuando el tamaño también es azar, dividir por él cancela ese ruido |
| 5. Sistemático. *Breve* | Un salto fijo que recorre la lista | El orden de la lista y el salto | Hereda lo bueno y lo malo del orden |

**2B. Estratos y conglomerados** (después de covarianza)

| Ficha | Lo que ves | Lo que cambias | La idea |
|---|---|---|---|
| 6. Estratos. *Completa* | Cuatro distritos y solo la variación que queda dentro | Agrupar por distrito o al azar | La diferencia entre estratos deja de contar como error |
| 7. Afijación. *Breve* | Cien fichas que repartes entre distritos | Proporcional, igual o Neyman | Depende de qué quieres estimar bien: el total o cada parte |
| 8. Conglomerados. *Breve* | Las mismas manzanas como estratos y como conglomerados | El papel que les das | Lo que ayuda en una estorba en la otra (B6) |
| 9. Correlación intraclase. *Completa* | La mudanza | Cuántos hogares cambian de sitio | Cuánto de la diferencia entre hogares es diferencia entre manzanas |
| 10. Efecto de diseño. *Completa, escrita en 3.5* | Cien hogares negros que se desvanecen hasta quedar los que valen | Parecido y entrevistas por manzana | Cuántas entrevistas simples valen las tuyas |

Si hay que recortar, las que sostienen al resto son la 2, la 9 y la 10.

### 3.2 Notación única

| En la app | Qué es | Cómo aparece en otros textos |
|---|---|---|
| N, n | Hogares o personas: población y muestra | En Penn State, al hablar de conglomerados, N y n pasan a contar conglomerados |
| y, Ȳ, ȳ | Valor de un hogar; media real; media de la muestra | μ para la media real |
| S² | Varianza de la población, entre N − 1 | σ² |
| π | Probabilidad de que un hogar salga. No es 3.14 | «probabilidad final de selección» en la ENAHO |
| w = 1/π | Peso base | Factor de expansión, factor de elevación, *d* |
| ȳ<sub>w</sub> | Media ponderada, Σwy / Σw | |
| h; N<sub>h</sub>, n<sub>h</sub>, W<sub>h</sub> = N<sub>h</sub>/N | Estrato, sus tamaños y su proporción | L es el número de estratos |
| C, c | Conglomerados: población y muestra | N y n (Penn State); M y m (INE de España); m<sub>h</sub> (ENDES); n<sub>I</sub> (Gutiérrez) |
| B, b | Hogares por conglomerado; entrevistas por conglomerado, n = c · b | m̄ (CEPAL), m (Gutiérrez), ñ (Naciones Unidas), b (Kalton) |
| ICC | Correlación intraclase | ρ (CEPAL), δ (Naciones Unidas), *roh* o tasa de homogeneidad |
| deff | Cociente de varianzas | Efecto de diseño, D² |
| deft = √deff | Cociente de errores estándar | **EDIS en la ENDES** |
| n<sub>ef</sub> = n / deff | Muestra efectiva | |

Dos reglas:
- ICC se escribe con letras y no con ρ, porque el índice ya usa ρ para la correlación.
- El buscador acepta todos los nombres de la tercera columna. Quien escriba «EDIS», «factor de elevación» o «roh» debe llegar a la ficha.

### 3.3 Experimentos en La Ciudad, con sus números

**E1. Mismo peso, distinto error.** Cien hogares, π = 1/9 en todos los casos.

| Diseño | Error estándar | Varianza frente a la simple |
|---|---|---|
| Simple | 0.85 | 1 |
| 25 por distrito | 0.48 | 0.32 |
| 4 manzanas completas | 3.80 | 19.9 |
| Sistemático, lista por manzanas | 0.60 | 0.51 |
| Sistemático, lista por filas | 0.34 | 0.16 |

Frase de cierre: *«Las cinco usan peso 9. El peso no sabe cómo elegiste.»*

**E2. Mudanza.** Un porcentaje de hogares intercambia casas al azar. El gasto promedio y S² no cambian; solo cambia quién vive al lado de quién. Muestra: 4 manzanas de 25. Promedio de 150 mudanzas.

| Se mudan | ICC | Error estándar | deff |
|---|---|---|---|
| Nadie | 0.77 | 3.80 | 19.9 |
| 30 % | 0.38 | 2.73 | 10.3 |
| 50 % | 0.19 | 2.03 | 5.7 |
| 60 % | 0.12 | 1.71 | 4.1 |
| 80 % | 0.03 | 1.10 | 1.7 |
| Todos | 0.00 | 0.86 | 1.0 |

Paradas con nombre, para dar escala: 30 % «como el rendimiento en escuelas peruanas», 50 % «como el consumo rural en Laos», 80 % «como muchas variables de hogares».

Para construirlo: sortear una sola vez, con semilla, un orden de mudanza para los 900 hogares. El mando toma los primeros y los baraja entre sí. Los techos se deslizan de una manzana a otra. En una mudanza concreta la cifra varía un poco, así que la app calcula la ICC en vez de leerla de esta tabla.

**E3. Sobremuestra.** Mismas cien entrevistas, repartidas entre los cuatro distritos. Media real: 21.62. Resultado de 20 000 muestras.

| Reparto | Sin peso | Con peso |
|---|---|---|
| 25 / 25 / 25 / 25 | 21.62 ± 0.48 | 21.62 ± 0.48 |
| 10 / 10 / 10 / 70 | **27.70 ± 0.46** | 21.62 ± 0.69 |
| 70 / 10 / 10 / 10 | **16.13 ± 0.45** | 21.61 ± 0.70 |

El segundo caso es el que hay que mostrar: sin peso el resultado es muy estable y está muy equivocado. A cambio, el error propio del distrito 4 baja de 1.01 a 0.53, que es la razón para sobremuestrear.

**E4. La trampa del salto.** Las casas de esquina gastan 12 soles más. La lista va manzana por manzana y se toma 1 de cada 25.
- Cada arranque cae siempre en la misma posición de la manzana: el error es 4.37, contra 1.63 de una muestra simple de 36.
- Sin esquinas ricas, el mismo salto da 0.67 y le gana a la simple (1.47).
- Con salto de 24, la trampa desaparece: 0.95.

**E5. Lotes vacíos.** Quedan 485 hogares en manzanas de 5 a 24 casas. Se eligen 6 manzanas completas.
- Dividir el total estimado entre N: error 4.05. Dividir entre los hogares que salieron: 3.01.
- El caso que convence: si *todas* las casas gastaran 20, la primera forma seguiría teniendo un error de 3.09 y la razón, cero.

**E6. Una casa para estimar el total.** Casas de 2, 4, 6 y 8; total 20. Se sortea una y se divide su valor entre su probabilidad.

| Probabilidades | Estimaciones posibles | Promedio | Error |
|---|---|---|---|
| Iguales | 8, 16, 24, 32 | 20 | 8.9 |
| Según el gasto | 20, 20, 20, 20 | 20 | 0 |
| Al revés del gasto | 5, 13.3, 30, 80 | 20 | 22 |

Es la versión propia, y más corta, del [elefante de Basu](https://www2.karlin.mff.cuni.cz/~omelka/Soubory/ankety/circus_example.pdf): las tres son insesgadas y una es inútil.

**Cuidado con el tamaño de La Ciudad.** Tiene solo 36 manzanas. La fórmula 1 + (b − 1) × ICC supone que visitas una parte pequeña de ellas. Con 20 manzanas de 5 predice 4.07 y el valor exacto es 2.20. En los experimentos conviene no pasar de 5 manzanas o mostrar el valor exacto y decir por qué difiere.

### 3.4 Ficha completa: Peso de muestreo

**Título:** Peso de muestreo · *sampling weight* · símbolo w
**También se busca como:** ponderación, factor de expansión, factor de elevación, ponderador

**La idea en una frase.** Es a cuántos hogares de la población representa cada hogar que entrevistaste.

**Pregunta para estudiar (antes de ver nada).** En La Ciudad quieres conocer mejor el distrito más rico. Haces 70 entrevistas ahí y 10 en cada uno de los otros tres. Los cuatro tienen 225 hogares. Si promedias las cien respuestas tal como llegaron, ¿qué sale?
- *El gasto real, porque son cien hogares sorteados.* → «El sorteo fue justo dentro de cada distrito, no entre distritos.»
- *Más que el real.* → «Sí. Sale cerca de 27.7 y el real es 21.6: siete de cada diez voces vienen del distrito que más gasta.» **(correcta)**
- *Menos que el real.* → «Sería al revés: pusiste más entrevistas donde se gasta más.»

**Figura.** La Ciudad, con los hogares elegidos en tinta. Un botón, **Dar peso**, hace crecer la base de cada bloque negro, sin tocar su altura, hasta ocupar el suelo de los hogares que representa. En el distrito 4 cada bloque cubre 3.2 lotes; en los otros, 22.5. Entre todos cubren los 900 lotes exactos.
- Un segundo botón, **Dejar caer el agua**, derrite los bloques. El nivel al que queda el agua es la media ponderada (azul), junto a la línea del valor real (rojo).

**Mandos.** Cuatro reguladores de entrevistas por distrito que siempre suman 100. Tres puntos de partida: Parejo, Más en el 4, Más en el 1.

**Número grande y frase.** «Sin peso: 27.6. Con peso: 21.5. Real: 21.6.» Las dos primeras cambian con cada muestra.

**En símbolos.** w = 1/π  ȳ<sub>w</sub> = Σ(w × y) / Σw

| Al tocar | La figura muestra | Texto |
|---|---|---|
| π | Se llena una parte de cada lote del distrito | «10 de 225 hogares: a cada uno le tocaba salir 4 de cada 100 veces.» |
| w | Solo las bases, vistas desde arriba | «225 entre 10 es 22.5. Este hogar habla por él y por otros 21.5.» |
| y | Solo las alturas | «Lo que respondió. El peso nunca lo cambia.» |
| Σ(w × y) | Los bloques con su volumen | «El volumen de todos juntos es el gasto total estimado de la ciudad.» |
| Σw | El suelo cubierto | «Suma 900, los hogares que hay. Si no se acerca a tu población, algo está mal.» |

**Cuándo vale.**
- Cuando cada hogar tenía una probabilidad conocida y mayor que cero de salir.
- Si un grupo no estaba en el marco, su probabilidad es cero y ningún peso lo recupera. Sin el distrito 4 en la lista, La Ciudad da 18.3 por más que ponderes.
- Con cuotas en la última etapa no hay probabilidad conocida. Puedes poner pesos, pero descansan en un supuesto: que quienes aceptaron se parecen a los que no buscaste.
- El peso no trae el error. Para calcularlo hacen falta también los estratos y los conglomerados.

**Lo que se suele confundir.**
- *Un peso grande no significa que esa persona importe más.* Significa que hubo menos entrevistas en su grupo.
- *Expandir a un millón no agranda la muestra.* Siguen siendo tus entrevistas.
- *Pesos que suman n o que suman N dan la misma media.* Solo cambian los totales.
- *Pesos muy desiguales cuestan precisión.* Con 10/10/10/70, la cuenta de Kish dice que tus cien valen 51 frente al reparto parejo.

**En tus encuestas.** Si sorteas aulas y después alumnos, las probabilidades se multiplican. Con 40 aulas de 200 y 10 alumnos por aula, uno de un aula de 25 pesa 5 × 2.5 = 12.5, y uno de un aula de 40 pesa 5 × 4 = 20. Si sorteas las aulas con probabilidad proporcional a su tamaño, el tamaño se cancela y todos pesan igual. La [ficha técnica de la ENAHO](https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-63/01_Ficha_Tecnica.pdf) define así su factor básico, el inverso de la probabilidad final de selección, y luego lo ajusta por no entrevista y por proyecciones de población.

**El mismo cálculo en R.**
```r
# Dos zonas, 600 entrevistas en cada una
zona <- data.frame(N = c(800000, 200000), n = c(600, 600), p = c(0.40, 0.60))
zona$w <- zona$N / zona$n                      # 1333.3 y 333.3
weighted.mean(zona$p, zona$n)                  # 0.50, sin peso
weighted.mean(zona$p, zona$n * zona$w)         # 0.44, con peso

# Con una base real: el peso va junto con el diseño
library(survey)
d <- svydesign(ids = ~conglomerado, strata = ~estrato, weights = ~peso,
               data = base, nest = TRUE)
svymean(~aprueba, d)
```

**Ejercicios moviendo la figura.**
1. Encuentra el reparto en que ponderar no cambia nada. *(25 en cada distrito.)*
2. Consigue que la media sin peso quede por debajo de 17. *(Carga el distrito 1; con 70 sale cerca de 16.)*
3. Quita el distrito 4 del marco y trata de acertar moviendo el resto. *(No se puede. Cambias el reparto y la media ponderada se queda cerca de 18.3.)*

**Ejercicios a mano.** Los números cambian en cada intento.
1. Un distrito tiene 225 hogares y entrevistas a 15. ¿Cuánto pesa cada uno? *(15.)* Si responde 0.067, la app dice: «Esa es la probabilidad. El peso es su inverso.»
2. Zona A: 800 000 adultos, 600 entrevistas, 40 % aprueba. Zona B: 200 000, 600 entrevistas, 60 %. ¿Qué porcentaje aprueba en total? *(44 %.)* Si responde 50: «Ese es el promedio sin peso. La zona A tiene cuatro veces más gente.»
3. Casas de 2, 4, 6 y 8. La de 8 entra siempre y de las otras tres sorteas una. ¿Qué pesos llevan? *(3 y 1.)* Las tres muestras posibles dan medias ponderadas de 3.5, 5 y 6.5, que promedian 5, el valor real. Sin peso darían 5, 6 y 7, que promedian 6.

**Antes y después.** Se apoya en probabilidad de inclusión y esperanza. Abre la puerta a Horvitz-Thompson, razón, afijación, efecto de diseño y calibración; más lejos, a los pesos por probabilidad de participar en evaluación de impacto.

**Dónde leerlo.** Lohr, 3.ª ed., secciones 2.4, 3.3 y 7.2. Penn State, STAT 506, lección 3. En español, [Gutiérrez, capítulo 6](https://bookdown.org/hagutierrezro/TRI/estrategia-de-estimacion.html).

### 3.5 Ficha completa: Efecto de diseño

**Título:** Efecto de diseño · *design effect* · símbolo deff
**También se busca como:** deft, EDIS, efecto del diseño, muestra efectiva

**La idea en una frase.** Cuántas veces cambia la varianza por elegir la muestra como la elegiste, en vez de sortearla simple con la misma cantidad de entrevistas.

**Pregunta para estudiar.** Entrevistas a 1200 personas en 60 puntos, 20 por punto. Los vecinos se parecen poco: su correlación es 0.10. ¿A cuántas entrevistas simples equivalen?
- *A 1200, porque casi no se parecen.* → «El parecido es chico, pero se repite en las 19 personas que acompañan a cada una.»
- *A unas 1080.* → «Eso sería quitar el 10 %. El parecido no resta: se multiplica por cuántos vecinos hay.»
- *A unas 410.* → «Sí. 1 + 19 × 0.10 = 2.9, y 1200 entre 2.9 son 414.» **(correcta)**

**Figura.** La Ciudad con cuatro manzanas completas en tinta: cien hogares. Al pulsar **¿Cuántas valen?**, los negros se aclaran hasta quedar solo los que equivalen a una muestra simple. Al lado, dos montañas de promedios: la simple en contorno y la tuya en azul, con la línea roja del valor real.

**Mandos.** El principal es **Mudanza**, de 0 a 100 %, con las tres paradas de E2. El segundo reparte las cien entrevistas: 4 manzanas de 25 o 5 de 20.

**Número grande y frase.** «deff 5.7. Con la mitad de los hogares mudados, tus cien entrevistas valen unas 18.»

**En símbolos.** deff = 1 + (b − 1) × ICC  n<sub>ef</sub> = n / deff  deft = √deff

| Al tocar | La figura muestra | Texto |
|---|---|---|
| ICC | Cada manzana a la altura de su propio promedio | «Qué parte de las diferencias es entre manzanas. Si cada manzana es una ciudad en miniatura, es casi cero.» |
| b − 1 | Una casa y los vecinos entrevistados con ella | «Cuántos compañeros repiten parte de lo que ella ya dijo.» |
| 1 | La montaña simple | «El punto de comparación: una muestra simple del mismo tamaño.» |
| deft | El ancho de las dos montañas | «Por este número se multiplica tu margen de error. Es la raíz, no el deff.» |

**Cuándo vale.**
- La fórmula corta sirve para planear: conglomerados parecidos en tamaño, una parte pequeña de ellos visitada y pesos iguales. Con estratos o pesos desiguales, el deff se calcula con los datos.
- Puede ser **menor que 1**. Por distritos, La Ciudad da 0.32: estratificar ayudó.
- Cada variable tiene el suyo. En el cuadro urbano de la ENDES 2016 va de 1.2 a 9.4.
- Si usas uno de otra encuesta, trae su ICC y no su deff. El deff cambia con las entrevistas por punto; la ICC viaja mejor, aunque tampoco es fija.

**Lo que se suele confundir.** El deff compara varianzas y el deft, errores estándar. La ENDES 2016 llama «efecto del diseño (EDIS)» al deft. Antes de dividir una muestra entre ese número, elévalo al cuadrado. Una pista: si el cuadro da el error estándar, compáralo con √(p(1 − p)/n). Si el cociente es el número publicado, es un deft.

**En tus encuestas.** Con las mismas 1200 entrevistas, correlación de 0.10 y proporción de 50 %:

| Reparto | deff | Valen | Margen de error |
|---|---|---|---|
| Sorteo simple | 1 | 1200 | 2.8 puntos |
| 120 puntos de 10 | 1.9 | 632 | 3.9 |
| 60 puntos de 20 | 2.9 | 414 | 4.8 |

Una ficha técnica que informa ± 2.8 en el tercer caso promete más de lo que tiene. Visitar más puntos con menos entrevistas en cada uno rinde más que alargar cada punto.

**El mismo cálculo en R.**
```r
# Para planear (no la llames deff: taparía a la función de survey)
deff_plan <- function(b, icc) 1 + (b - 1) * icc
deff_plan(b = c(5, 10, 20, 30), icc = 0.05)   # 1.20 1.45 1.95 2.45

# ICC con todos los hogares de La Ciudad (manzanas iguales)
icc <- function(y, g) {
  b <- length(y) / length(unique(g))
  1 - b / (b - 1) * sum((y - ave(y, g))^2) / sum((y - mean(y))^2)
}

# Con una encuesta: d es el diseño de la ficha de peso
r <- svymean(~aprueba, d, deff = TRUE)
c(deff = deff(r), deft = sqrt(deff(r)))
```
**Ejercicios moviendo la figura.**
1. Muda hogares hasta que cien entrevistas valgan al menos 20. *(Un poco más de la mitad: hace falta un deff de 5.)*
2. Con la mudanza en cero, pasa de 4 manzanas de 25 a 5 de 20. ¿Qué se movió más, el error o el recorrido? *(El error baja de 3.80 a 3.35 y visitas una manzana más.)*
3. Muda a todos. ¿Por qué ya no importa elegir manzanas enteras? *(Cada manzana quedó como un sorteo de la ciudad.)*

**Ejercicios a mano.**
1. b = 10, ICC = 0.20. ¿deff? *(2.8.)* Si responde 3: «Son los compañeros, 9, no los 10.»
2. ENDES 2016, zona urbana: anemia en niños, 13 664 casos, EDIS 1.399. ¿Cuántos casos simples valen? *(Unos 6 981.)* Si responde 9 767: «Dividiste entre el deft. Falta elevarlo al cuadrado.»
3. Escuelas con ICC de 0.40. Compara 10 y 20 alumnos por escuela. *(deff 4.6 y 8.6: el doble de alumnos por escuela casi no agrega información.)*

**Antes y después.** Se apoya en error estándar, covarianza y correlación intraclase. Abre la puerta a tamaño de muestra, poder con sorteo por grupos, errores agrupados y Rao-Scott.

**Dónde leerlo.** Lohr, 3.ª ed., secciones 5.2 y 7.4. Naciones Unidas, [capítulo VI](https://unstats.un.org/Unsd/hhsurveys/pdf/Chapter_6.pdf). En español, [Gutiérrez, capítulo 5](https://bookdown.org/hagutierrezro/TRI/tamano-de-muestra.html).

### 3.6 Prueba de entrada del capítulo 2

La primera opción es la correcta; la app las mezcla.

1. **Todos los hogares tienen 1 de cada 9 posibilidades de salir. ¿Es una muestra aleatoria simple?** *No necesariamente: falta saber qué grupos pueden salir juntos* / Sí, eso la define / Solo si son más de 30. → Ficha 1
2. **Entrevistaste a 600 en Lima y 600 en el resto del país. ¿Cuándo hay que ponderar?** *Al hablar del país entero* / Siempre, también dentro de Lima / Nunca, porque son iguales. → Ficha 2. *(Supone un sorteo simple dentro de cada zona.)*
3. **Las manzanas son muy parejas por dentro y distintas entre sí. ¿Cómo conviene usarlas para ganar precisión?** *Como estratos* / Como conglomerados / Da igual. → Fichas 6 y 8
4. **Pasas de 10 a 20 entrevistas por punto, con los mismos puntos. ¿Qué hace el error?** *Baja menos que si las repartieras en puntos nuevos* / Baja igual que en una muestra simple / Sube. → Ficha 9
5. **Una tabla dice «efecto del diseño: 2.0» y aclara que compara errores estándar. ¿Cuánto valen 1000 casos?** *250* / 500 / 707. → Ficha 10

### 3.7 Correcciones puntuales

- **Ficha Error estándar, «Cuándo vale».** Dice que en la muestra simple «todos los hogares entran al sorteo por igual y ninguno sale dos veces». Eso también describe a las cuatro manzanas. Propuesta: «cualquier grupo de cien hogares tiene la misma posibilidad de salir». El índice ya lo define bien.
- **Índice, Efecto de diseño.** Dice «cuánto aumenta la varianza». Propuesta: «cuántas veces cambia la varianza… Puede ser menor que 1».
- **Laboratorio, «valen lo que 6 al azar» y «lo que 250».** Son correctos, porque descuentan que la ciudad es pequeña. Con n/deff, la cuenta que enseña la ficha, salen 5 y 308. Conviene una sola convención, o la cuenta a mano no va a coincidir. Yo usaría n/deff en toda la app y diría «en una población grande».
- **Libro acompañante, capítulos de Lohr.** Hoy el 2 lleva solo al capítulo 1 y el 4, a los capítulos 8 y 13. Propuesta:

| Lohr | Fichas de la app |
|---|---|
| 2 | Capítulo 1; 2A: peso (2.4) y sistemático (2.8) |
| 3 | 2A: peso; 2B: estratos y afijación |
| 4 | 2A: razón; capítulos 8 y 13 |
| 5 | 2B: conglomerados, intraclase; 2A: sistemático (5.5) |
| 6 | 2A: Horvitz-Thompson; capítulo 13 |
| 7 | 2A: peso; 2B: efecto de diseño; capítulo 13 |

---

## 4. Lo que conviene descartar

- **Una ficha por tipo de muestreo, con ventajas y desventajas.** Gonzalo ya lo tiene en su libro y lo usa. El valor está en ver qué cambia y qué no entre diseños.
- **La varianza de Horvitz-Thompson con probabilidades conjuntas como fórmula principal.** Es la parte más pesada y casi nadie la calcula a mano. Basta decir que hace falta saber qué pares pueden salir juntos.
- **Enseñar la afijación de Neyman con La Ciudad actual.** Los cuatro distritos tienen casi la misma dispersión (entre 4.9 y 5.4), así que Neyman y proporcional coinciden. Hay que usar otro ejemplo: con desviaciones de 2, 4, 6 y 12, el reparto es 8, 17, 25 y 50, y el error baja de 0.67 a 0.55.
- **El elefante de Basu como historia central.** Es famoso, pero E6 enseña lo mismo con las cuatro casas que ya conoce. Queda como nota para el informe 11.
- **Porcentajes de «muestra mínima».** Refuerzan la confusión B7.
- **La palabra «representativa» sin apellido.** Si aparece, que diga de qué: «con peso, reproduce los totales de cada distrito».

---

## 5. Qué no se pudo leer o comprobar

- **Lohr por dentro.** Leí el índice oficial de la 3.ª edición, no el texto. Las referencias de sección vienen de ahí; el contenido exacto de cada una debe revisarse con el libro.
- **Correlación intraclase en encuestas de opinión peruanas.** Los documentos técnicos de LAPOP Perú de 2008, 2010, 2014 y 2016 no publican valores. El mejor dato sería el de las propias encuestas de Gonzalo.
- **Efectos de diseño del Perú en CEPAL.** El documento anuncia tablas de 18 países, pero la parte que pude leer termina antes de Perú.
- **Confusión entre estratos y conglomerados.** No encontré un estudio que la mida. Me apoyo en el libro de Gonzalo y en la lógica del tema.
- **Las páginas largas las leí con un lector automático** que resume. Comprobé con mis ojos la definición y el cuadro urbano de la ENDES y la tabla peruana de Gutiérrez. El resto de las cifras conviene mirarlo en la fuente antes de publicarlo en una ficha.
- **Licencias.** Penn State declara CC BY-NC 4.0. No vi licencia en StatVillage, Gutiérrez ni los manuales. Las fichas de este informe son redacción propia y los ejercicios también, salvo los datos citados de la ENDES.
- **Las figuras no están construidas.** El ensanchado de bloques, el agua y la mudanza son diseño en papel, con los números comprobados.

### Decisiones que le tocan a Gonzalo

1. **¿El bloque de pesos va justo después del capítulo 1, antes de contrafactual y experimentos?** Yo lo pondría ahí: es corto, lo usa en el trabajo y prepara los pesos de la evaluación de impacto.
2. **¿Puede usar una encuesta suya, ya cerrada y sin datos personales, para calcular correlaciones intraclase reales?** Reemplazaría las referencias de otros países y sería un primer resultado útil fuera de la app.
