# 06. Inferencia, pruebas y poder

Informe para Alejandría, 23 de diciembre de 2026. Cubre los capítulos 3 (pruebas y poder) y 15 (inferencia formal). Los números de los ejemplos se calcularon en R 4.3; donde hay simulación, se dice.

**En una frase.** Gonzalo ya sabe calcular y leer pruebas. Lo que falta es ver que la prueba, el intervalo, el poder y el tamaño de muestra son la misma cuenta mirada desde cuatro lados, y que casi todos los malentendidos salen de no distinguir "si no hubiera efecto" de "si lo hubiera".

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1.1 Partir el capítulo 3 en dos (esfuerzo bajo)

- **Cambio:** separar "Probabilidad" (condicional, Bayes, covarianza, ley de grandes números, límite central) de "Pruebas y poder". El primero lo define el informe 03. El segundo queda con las fichas de la sección 3.1. La síntesis decide qué número lleva cada uno.
- **Por qué:** hoy el 3 junta unas diez ideas, y la ruta ya lo visita dos veces. Además mezcla lo que él no sabe (probabilidad) con lo que sí usa (pruebas), así que la prueba de entrada no puede mandarlo a un solo lugar.

### 1.2 Hacer de "Tamaño de muestra" la ficha estrella, con tres pestañas y efecto de diseño (esfuerzo medio)

- **Cambio:** una ficha que además sirve como calculadora de trabajo. Tres preguntas: *estimar* (¿cuánto margen tengo?), *comparar* (¿alcanza para ver una diferencia?) y *por dominios* (¿alcanza en cada región?). Siempre visibles: efecto de diseño y tasa de respuesta. Texto completo en 3.3.
- **Por qué:** es lo que él decide en su trabajo y lo que el plan marca como hueco. La ficha de error estándar de la maqueta saca los 4 puntos de margen "que pones en la ficha técnica" con la cuenta del sorteo simple; avisa que por manzanas no vale, pero no dice cuánto cambia. Una ficha técnica peruana real usa esa misma cuenta: Ipsos declara ±2.822 % con 1206 casos en una muestra de conglomerados, con cuotas en la última etapa, y calcula "en una muestra aleatoria simple" ([informe técnico, febrero de 2026](https://www.ipsos.com/sites/default/files/ct/news/documents/2026-03/IT_Nacional%20%20Publicaci%C3%B3n%2026Febrero.pdf)). Es el mejor ejemplo local posible.

### 1.3 Obligar a apostar antes de simular (esfuerzo bajo)

- **Cambio:** en el capítulo 1 ("Lanza las redes", "La Ciudad") y en el laboratorio, el botón de simular aparece después de marcar una predicción. Hoy la maqueta solo pregunta antes en el modo Estudiar de las fichas y en "Piénsalo antes de verlo". Al terminar, la pantalla compara la apuesta con lo que salió. En modo Consultar no se pregunta nada.
- **Por qué:** es el dato más útil que encontré para una app de simulaciones. Con el mismo programa sobre distribuciones muestrales, los estudiantes pasaron de 22 % a 49 % de razonamiento correcto cuando solo exploraban, y de 16 % a 72 % cuando primero predecían y luego comprobaban ([Chance, Garfield y delMas, 2000](https://files.eric.ed.gov/fulltext/ED474052.pdf)). Fueron grupos distintos y no hubo sorteo. En una tercera versión, más larga, bajó a cerca de 60 %, así que conviene una sola apuesta corta por figura.

### 1.4 Una ficha que une prueba e intervalo (esfuerzo medio)

- **Cambio:** ficha nueva, "El intervalo como lista de valores que los datos no descartan". Se arrastra el valor supuesto por el eje y se va dibujando su valor p. Donde la curva cruza 0.05 están los extremos del intervalo del 95 %. Especificación en 3.6.
- **Por qué:** es el paso de usar a entender con mejor relación entre costo y provecho. Ver el intervalo así también corrige el "no hay diferencia" cuando p > 0.05. En un estudio citado en la revisión de [Castro Sotos y otros (2007)](https://lirias.kuleuven.be/retrieve/5539), 44 % leyó mal un resultado no significativo cuando se lo mostraron como prueba y 18 % cuando se lo mostraron como intervalo.

### 1.5 Que el laboratorio de poder muestre también la exageración (esfuerzo bajo)

- **Cambio:** en "¿Tu muestra alcanza para ver el efecto?" agregar una segunda cifra: "Las encuestas que lo detectan dicen, en promedio, X puntos". Y una raya punteada en el umbral de detección.
- **Por qué:** con los valores que la maqueta trae al abrir (efecto 5, 200 personas, desviación 20) el poder es 42 %. El umbral cae en 5.54 puntos: para detectar un efecto de 5 hay que haber medido más de 5.54. Las que lo detectan promedian 7.6, una vez y media el valor real. Es el error de magnitud de [Gelman y Carlin (2014)](https://sites.stat.columbia.edu/gelman/research/published/PPS551642_REV2.pdf), que ubican el problema en poderes por debajo de 0.5. La figura ya tiene todo lo necesario; solo falta la cifra.

### 1.6 Adelantar la verosimilitud como idea visual y dejar el resto en el 15 (esfuerzo medio)

- **Cambio:** ficha "Verosimilitud" (3.5) después de Bayes, sin derivadas. El capítulo 15 la retoma con la curva, su curvatura y la cota de Cramér-Rao. Agregar una ficha breve de estimación bayesiana, que hoy no existe en el plan: está el teorema, pero no su uso para estimar.
- **Por qué:** la verosimilitud es la pieza que comparten la estimación clásica y la bayesiana. En el curso MIT 18.05 aparece en la clase 10, justo antes de las cinco clases de actualización bayesiana y mucho antes de las pruebas, que empiezan en la 17 ([calendario](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/calendar/)). Dejarla para el final de quince capítulos esconde lo que une todo.

### 1.7 Dos correcciones de texto en lo ya hecho (esfuerzo bajo)

- **Maqueta, "Cien encuestas, cien intervalos":** dice que leer "95 % de probabilidad de que el valor esté aquí" es "el error más común". No lo pude respaldar. En [Hoekstra y otros (2014)](https://lists.ime.usp.br/archives/abe/attachments/20160408/5ebeabd3/attachment-0002.pdf) la marcó 59 % de los investigadores, pero 86 % marcó otra: que la hipótesis nula "probablemente es incorrecta". Propongo "un error muy común".
- **Plan, columna "Dónde leerlo":** para el 3 cita las clases 17 a 19 del MIT. Faltan la 20 (comparación con el enfoque bayesiano) y las 22 a 24 (intervalos y bootstrap). Para el 15, además de la 10, sumar las 11 a 16.

## 2. Hallazgos con su evidencia

### 2.1 Empezar por simulación ayuda, con pruebas modestas

**Comprobado en las fuentes**

- George Cobb propuso reemplazar el curso construido sobre la normal por uno que parta de la permutación. Su lógica es "aleatorizar, repetir, rechazar", y llama "tiranía de lo calculable" a enseñar solo lo que se podía hacer a mano ([Cobb, 2007](https://journalpub.escholarship.org/tise/article/1792/galley/1235/download)).
- En una universidad, el curso con aleatorización ganó 11.6 puntos en una prueba de conceptos y el tradicional 5.6 (diferencia de 6, intervalo de 3.4 a 8.6). Mejoró sobre todo en pruebas de significación (23.9 contra 10.6) y probabilidad. Empeoró en estadística descriptiva (6.0 contra 16.1) ([Tintle y otros, 2014](https://core.ac.uk/download/214190065.pdf)).
- En un experimento con asignación al azar, la ventaja queda incierta: 0.71 sobre 10 en intervalos (de 0.04 a 1.39) y 0.31 en pruebas (de −0.40 a 1.01). Los autores llaman a sus resultados "claramente no concluyentes" ([Maurer y Lock, 2016](https://escholarship.org/content/qt0wm523b0/qt0wm523b0.pdf?t=odeb84), 101 estudiantes).
- Un estudio con datos de 86 instituciones y controles por estudiante y docente encuentra las mayores ganancias con los textos basados en simulación ([SERJ 21(3)](https://iase-web.org/ojs/SERJ/article/view/6); solo leí el resumen).
- La crítica en español: el remuestreo solo pone a prueba la hipótesis nula, deja fuera el error de tipo II, las decisiones y la mirada bayesiana. Sirve como etapa de paso, no como reemplazo ([Borovcnik, 2019](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1195869/Borovcnik2019Infer25C325AAncia.pdf)).

**Lo que infiero para Gonzalo.** Casi toda esa evidencia es de cursos introductorios, y varios de los estudios favorables los firman autores del propio curso. Él ya entiende bootstrap y permutación, así que otra simulación por sí sola le aporta poco. Lo que le sirve es el puente: que cada ficha muestre el mismo número por tres caminos (simulado, con fórmula, en R) y explique cuando no coinciden.

### 2.2 Cómo se leen mal el valor p y el intervalo

| Lectura equivocada | Cuántos | Fuente |
|---|---|---|
| "Hay 95 % de probabilidad de que la media esté entre 0.1 y 0.4" | 58 % de primer año, 50 % de maestría, 59 % de investigadores | [Hoekstra y otros, 2014](https://lists.ime.usp.br/archives/abe/attachments/20160408/5ebeabd3/attachment-0002.pdf) |
| "La hipótesis nula probablemente es incorrecta" | 73 %, 68 % y 86 % | Misma |
| Invertir la condicional en el nivel de significación | 53 % de 436 estudiantes | [Vallecillos, en Castro Sotos y otros](https://lirias.kuleuven.be/retrieve/5539) |
| Un intervalo de 90 % es más ancho que uno de 95 % | 73 % de 180 estudiantes | [Fidler, en Castro Sotos y otros](https://lirias.kuleuven.be/retrieve/5539) |
| "No significativo" leído como "no hay efecto" | 51 % de 791 artículos | [Amrhein, Greenland y McShane, 2019](https://media.nature.com/original/magazine-assets/d41586-019-00857-9/d41586-019-00857-9.pdf) |
| Lo mismo, en discusiones de artículos de psicología | 81 % en total; 58 % lo extiende a la población | [Estudio de 2009, 2015 y 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC11919487/) |

- **Hay disputa sobre la primera cifra.** [García-Pérez y Alcalá-Quintana (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4937803/) repitieron el estudio agregando afirmaciones correctas. Los de primer año aceptaban igual las correctas y las falsas, lo que parece más azar que error. Concluyen que el problema no es tan extendido como se dijo. Para la app: las opciones de una pregunta deben incluir siempre una correcta.
- **Todas las lecturas malas comparten forma:** confundir P(datos | hipótesis) con P(hipótesis | datos). Por eso la condicional debe ir antes que el valor p.
- **La guía de referencia** es la de [Greenland y otros (2016)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414): 25 malentendidos con su corrección. Agrega algo que conviene poner en la ficha: el valor p pone a prueba todo el modelo, no solo la hipótesis nula. Un p pequeño puede venir de una muestra mal sacada.

### 2.3 Qué recomiendan hoy

- Los seis principios de la asociación estadounidense: el valor p mide incompatibilidad con un modelo, no la probabilidad de la hipótesis, ni el tamaño ni la importancia del efecto, y no debe decidir solo ([ASA, 2016](https://www.stat.berkeley.edu/%7Ealdous/Real_World/ASA_statement.pdf)).
- No hay acuerdo en abandonarlo. Otro grupo de la misma asociación sostiene que, bien aplicadas, las pruebas dan más rigor, y que los umbrales sirven cuando hay que actuar ([2021](https://magazine.amstat.org/blog/2021/08/01/task-force-statement-p-value/)). La app debería enseñar a leerlo bien, no a despreciarlo.
- Dos ayudas de lenguaje de [Rafi y Greenland (2020)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7528258): hablar de valores *compatibles* con los datos, y traducir el valor p a monedas. Un p de 0.05 equivale a 4.3 caras seguidas: apenas más raro que sacar cuatro.

### 2.4 Poder y tamaño de muestra

- El poder calculado después, con el efecto observado, no agrega nada: es el valor p con otro nombre, y con p = 0.05 siempre da cerca de 50 % ([Hoenig y Heisey, 2001](https://fortinlab.bio.uci.edu/resources/Hoenig_and_Heisey_(2001).pdf)).
- El tamaño se justifica por el efecto más chico que importaría, no por el que uno espera ni por el de un piloto. También vale justificarlo por precisión o por presupuesto, si se dice ([Lakens](https://lakens.github.io/statistical_inferences/08-samplesizejustification.html)).
- Para hogares, Naciones Unidas usa n = z² r(1 − r) f k / (p · personas por hogar · e²), con efecto de diseño f = 2 si no hay un dato mejor y k = 1.1 por no respuesta ([documento de muestreo](https://unstats.un.org/unsd/demographic/meetings/egm/Sampling_1203/docs/no_2.pdf)). Ese k supone una no respuesta baja. Ipsos informa 20 % de respuesta, así que en encuestas de opinión hay que poner el dato propio.
- **Trampa de nombres.** La ENDES publica un "EDIS" que es la razón entre *errores estándar*. El efecto de diseño de Lohr y de la app es la razón entre *varianzas*: hay que elevarlo al cuadrado. "Actualmente unida" tiene EDIS 2.153, o sea un efecto de diseño de 4.6 ([INEI, ENDES 2019, apéndice B](https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Endes2019/pdf/ApendiceB.pdf)).
- Estimar una interacción puede pedir 16 veces la muestra: tiene el doble de error y suele ser de la mitad de tamaño ([Gelman, 2018](https://statmodeling.stat.columbia.edu/2018/03/15/need16/)).

### 2.5 Bootstrap: lo que falta agregar a lo que ya sabe

- No arregla una muestra chica. El intervalo de percentiles es peor que el de t con pocos datos y algo mejor con muchos. En poblaciones exponenciales, recién le gana desde n = 35 ([Hesterberg, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4784504)). Mi simulación con n = 8: cubre 84 % en vez de 95 %, y el de t, 90 %. Su libro, en la versión leída el 21 de diciembre, lo recomienda justo para muestras chicas.
- Sale angosto por un factor √((n − 1)/n). Es el mismo n − 1 del capítulo 1.
- La nube de remuestreos se centra en *tu* resultado, no en el valor real. Repetir más veces no acerca a la verdad.
- Hay que remuestrear como se sacó la muestra. Simulé 30 manzanas de 10 hogares con correlación 0.10: remuestrear personas da 0.058 y remuestrear manzanas 0.079. El error real es 0.080.

### 2.6 Comparaciones múltiples

- Con 20 cruces independientes y ninguna diferencia real, la probabilidad de encontrar al menos una "significativa" es 64 %.
- No hace falta pescar. Basta con que la comparación elegida dependa de lo que se vio en los datos ([Gelman y Loken, 2014](https://lists.ime.usp.br/archives/abe/attachments/20160408/5ebeabd3/attachment-0004.pdf)).
- Hay dos salidas y conviene mostrar ambas: corregir los valores p, o estimar todos los grupos juntos y acercar los extremos al centro ([Gelman, Hill y Yajima](https://arxiv.org/pdf/0907.2478)). La segunda lleva a estimación por dominios y modelos multinivel, útil si algún día reporta 25 regiones.

### 2.7 Bayes y verosimilitud

- Una tarea de Bayes contada en personas ("de cada 1000...") la resuelve bien 24 %; en porcentajes, 4 %. La mitad vuelve a los porcentajes aunque el enunciado venga en personas ([Weber, Binder y Krauss, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/)). El árbol debe dibujar personas y no dejar solo el número.
- [La página de Kristoffer Magnusson](https://rpsychologist.com/likelihood) ya resuelve muy bien la superficie de verosimilitud en 3D que se gira. Su visualización es de dominio público (CC0), el código tiene licencia MIT y el texto CC BY 4.0, según la propia página. Es el mejor punto de partida para el capítulo 15.
- Las lecturas de MIT 18.05 son CC BY-NC-SA 4.0 ([página](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/classes-reading-and-in-class-materials)).

## 3. Listo para usar

### 3.1 Fichas, orden y qué pasa a repaso

**Capítulo de pruebas y poder.** Pide el capítulo 1 y la probabilidad condicional.

| Orden | Ficha | Tipo | Lo que la hace nueva para él |
|---|---|---|---|
| 1 | Tres montañas: población, muestra y promedios | Repaso con trampa | Crecer *n* angosta la tercera; sacar más muestras solo la dibuja mejor |
| 2 | Valor p, barajando ocho hogares | Completa (3.4) | Se cuentan las 70 barajadas a mano |
| 3 | Intervalo como lista de valores no descartados | Completa (3.6) | Prueba e intervalo son la misma curva |
| 4 | ¿De cada 100 hallazgos, cuántos son ciertos? | Breve, con árbol | El valor p no contesta esto; Bayes sí |
| 5 | Dos errores, poder y exageración | Laboratorio | Detectar con poco poder infla el efecto |
| 6 | Tamaño de muestra | Completa (3.3) | Estimar, comparar y dominios, con efecto de diseño |
| 7 | "No significativo" no es "no hay" | Breve | Prueba de equivalencia con un mínimo que importe |
| 8 | Muchas comparaciones | Breve | Corregir o estimar todo junto |
| 9 | Por qué t y no z | Breve | El costo de no conocer σ |
| 10 | Por qué R no da lo mismo que tu fórmula | Breve | Wald contra Wilson |
| 11 | Bootstrap: cuándo no | Breve | Muestras chicas y muestras por manzanas |
| 12 | Verosimilitud | Completa (3.5) | Abre Bayes y el capítulo 15 |
| 13 | Estimar con lo que ya sabías | Breve | Prior como encuestas que ya hiciste |

**Capítulo 15, en este orden.** Entre corchetes, lo que pide antes.

1. Máximo de la curva: log-verosimilitud y estimador [derivadas, 7].
2. La curvatura es el error estándar: información de Fisher [7].
3. Qué hace bueno a un estimador: sesgo, varianza, consistencia, eficiencia [1].
4. Cota de Cramér-Rao: nadie insesgado baja de ahí [integrales, 11].
5. Tres pruebas sobre una sola curva: Wald, puntaje y razón de verosimilitud. Explica la ficha 10.
6. Neyman-Pearson: por qué la razón de verosimilitud es la mejor prueba.
7. Transformar variables y método delta [11 y 12]. Conecta con el 13.
8. Límite central demostrado [Taylor, 12].
9. Modelos conjugados: la versión completa de la ficha 13.

Los bloques coinciden con el programa de Inferencia Estadística del posgrado de matemáticas de la UNAM: familias paramétricas, estimación, intervalos, pruebas y bondad de ajuste ([programa](https://matematicas.posgrado.unam.mx/wp-content/uploads/2023/10/Inferencia-Estadistica_0.pdf)). Bondad de ajuste no está en el plan; bastaría una ficha breve de chi cuadrado que enlace con Rao-Scott.

**Pasa a repaso** (solo se abre si falla la prueba de entrada): definición de valor p, errores tipo I y II, grados de libertad, regla de decisión, chi cuadrado observado contra esperado, y la mecánica de bootstrap y permutación. Una advertencia: en su libro la definición está bien y la frase de cierre a veces la contradice (un intervalo ya calculado con "5 % de probabilidad" de fallar). El repaso debe pedirle *juzgar frases*, no recitar definiciones.

### 3.2 Prueba de entrada

La correcta va marcada aquí; en la app, el orden cambia.

1. **Una encuesta da p = 0.03 para la diferencia entre hombres y mujeres. ¿Qué es ese 0.03?**
   - Correcta: lo raro que sería ver una diferencia así o mayor si en la población no hubiera ninguna.
   - La probabilidad de que no haya diferencia. *Lleva a la ficha 4.*
   - La probabilidad de que el resultado se deba al azar. *Lleva a la ficha 2.*
2. **El intervalo del 95 % para una diferencia va de −1 a 9 puntos. ¿Qué puedes escribir?**
   - Correcta: los datos son compatibles con una caída de 1 punto y con una subida de 9.
   - No hay diferencia. *Ficha 7.*
   - La diferencia es de 4 puntos, con 95 % de seguridad. *Ficha 3.*
3. **1200 encuestas dan ±2.8 puntos a nivel nacional. ¿Qué margen tiene la diferencia entre dos mitades de 600?**
   - Correcta: ±5.7.
   - ±2.8. *Ficha 6.*
   - ±4.0. *Es el de cada mitad por separado. Ficha 6.*
4. **Un estudio con poco poder encuentra un efecto significativo. ¿Qué esperas de su tamaño?**
   - Correcta: que esté exagerado.
   - Que sea más confiable, porque se detectó con poca gente. *Ficha 5.*
   - Nada en especial. *Ficha 5.*
5. **Cruzas 20 preguntas independientes con el sexo y en la población no hay ninguna diferencia. ¿Qué tan probable es que alguna salga con p < 0.05?**
   - Correcta: 64 %.
   - 5 %. *Ficha 8.*
   - 20 %. *Ficha 8.*

### 3.3 Ficha completa: Tamaño de muestra

**La idea en una frase.** El tamaño de la muestra se decide hacia atrás: primero dices qué error aguantas o qué diferencia te importa, y de ahí sale cuánta gente entrevistar.

**Pregunta para estudiar.** *Tienes 1200 encuestas y un margen de ±2.8 puntos. Quieres que la diferencia entre hombres y mujeres tenga ese mismo margen. ¿Cuántas necesitas? 1200, 2400 o 4800.* Respuesta: 4800. Cada mitad tiene la mitad de la gente, y al restar se suman las dos varianzas. El error se duplica, y para deshacerlo hace falta el cuádruple.

**La figura.** Una barra negra que es tu presupuesto de encuestas. Abajo, una regla en puntos porcentuales con una franja azul: el margen. Tres botones cambian lo que se ve.

- *Estimar:* una franja azul alrededor del resultado. Al alargar la barra se angosta, cada vez menos.
- *Comparar:* la barra se parte en dos y aparecen dos montañas, una centrada en cero y otra en la diferencia que te importa. En azul, la parte de la segunda que pasa el umbral: el poder.
- *Por dominios:* la barra se corta en pedazos y cada uno muestra su propia franja, mucho más ancha.

En las tres hay dos controles más: efecto de diseño (de 1 a 4) y tasa de respuesta. Al subir el efecto de diseño, parte de la barra negra se vuelve hueca: son las encuestas que hiciste y no te aportan. La parte llena es la **muestra efectiva**.

**La fórmula.** Se enciende la parte de la figura al tocar cada símbolo.

- Para estimar una proporción: n = z² · p(1 − p) / e² × deff
- Para comparar dos grupos, por grupo: n = (z + z_poder)² · [p₁(1 − p₁) + p₂(1 − p₂)] / d² × deff
- Para una población chica: n = n₀ / (1 + n₀/N)
- Casas a visitar: n / tasa de respuesta

| Símbolo | Qué es | Qué se enciende |
|---|---|---|
| z | 1.96 para 95 % de confianza | El borde de la franja |
| z_poder | 0.84 para 80 % de poder | La parte de la montaña que pasa el umbral |
| p(1 − p) | Qué tan dividida está la gente; el máximo es 0.25 | El ancho de la montaña |
| e, d | El error que aguantas, la diferencia que te importa | La distancia en la regla |
| deff | Cuánto crece la varianza por tu diseño | La parte hueca de la barra |

**Para memorizar.** Con 95 % y 80 %, los dos valores z suman 2.8. Con esa suma se arma la regla rápida: n por grupo ≈ 16 × 0.25 / d². Para ver 10 puntos, unos 400 por grupo. Para ver 5, unos 1600.

**Cuándo vale y cuándo no.**

- Las fórmulas suponen un sorteo. Con cuotas o voluntarios el número no tiene ese significado, aunque la cuenta salga.
- Dividir entre la tasa de respuesta te asegura *cantidad*, no parecido. Si los que no contestan son distintos, el sesgo sigue ahí.
- El efecto de diseño se toma de una encuesta parecida. Sin dato, Naciones Unidas sugiere 2 para hogares.
- La d es la diferencia más chica por la que cambiarías una decisión. No es la que esperas encontrar.
- No calcules el poder al final con lo que salió: repite el valor p.

**En tus encuestas.** Una encuesta nacional de 1206 casos se publica con ±2.8 puntos. Esa cuenta es para un sorteo simple. Con un efecto de diseño de 2, supuesto aquí solo para el ejemplo, el margen sería ±4.0 y las 1206 entrevistas pesarían como 603. No se ve en la ficha técnica, pero cambia qué puedes llamar una subida.

| Objetivo | Sorteo simple | Con deff 1.5 | Visitas, si responde 70 % |
|---|---|---|---|
| Estimar con ±3 puntos | 1068 | 1601 | 2288 |
| Ver 40 % contra 45 %, con 80 % de poder | 3068 en total | 4602 | 6575 |

**En R.**

```r
# Estimar: cuántas para un margen e
z <- qnorm(0.975); e <- 0.03; deff <- 1.5; responde <- 0.70
n <- ceiling(z^2 * 0.25 / e^2 * deff)
c(encuestas = n, visitas = ceiling(n / responde))   # 1601 y 2288

# Comparar: cuántas por grupo para ver 40 % contra 45 %
power.prop.test(p1 = 0.40, p2 = 0.45, power = 0.80)$n   # 1533.3

# Al revés: qué poder tengo con 600 por grupo
power.prop.test(n = 600, p1 = 0.40, p2 = 0.45)$power   # 0.42
```

La fórmula de arriba da 1531 y R da 1534. La diferencia es que R usa la proporción conjunta para el umbral. Ninguna está mal.

**Tres que se resuelven moviendo la figura.**

1. Con 1200 encuestas y deff 1, sube el deff hasta que el margen llegue a ±4. ¿Dónde quedó? *En 2.*
2. Pasa a "Por dominios" y corta las 1200 en cuatro. ¿Qué margen tiene cada uno? *±5.7.*
3. En "Comparar", con 600 por grupo, busca la diferencia más chica que alcanza 80 % de poder. *8 puntos.*

**Tres a mano, con números que cambian.**

1. Esperas 20 % y aguantas ±4. ¿Cuántas en un sorteo simple? *385. (1.96² × 0.16 / 0.0016 = 384.2, y se redondea hacia arriba.)*
2. La Ciudad tiene 900 hogares y S = 10 soles. ¿Cuántos para un margen de 2 soles? *n₀ = 96.04; con población finita, 86.8, o sea 87.*
3. Una encuesta entrevista a 10 hogares por manzana y la correlación dentro de la manzana es 0.05. ¿Cuál es el deff y el margen con 1200? *1 + 9 × 0.05 = 1.45; ±3.4 puntos.*

**Un cierre fuera de la app.** Tomar una ficha técnica que haya firmado él y rehacer el margen con el efecto de diseño calculado de sus propios datos.

**Se apoya en** error estándar y varianza de una resta. **Abre la puerta a** efecto mínimo detectable (4), efecto de diseño (2) y afijación (2).
**Dónde leerlo.** Lohr, sección sobre tamaño de muestra del capítulo 2 y capítulo 5 para conglomerados; [Lakens, capítulo 8](https://lakens.github.io/statistical_inferences/08-samplesizejustification.html).

### 3.4 Ficha completa: Valor p, barajando ocho hogares

**La idea en una frase.** El valor p cuenta qué tan seguido el puro azar produce una diferencia como la tuya o mayor.

**Pregunta para estudiar.** *Tres hogares con programa y tres sin él. Los tres con programa gastan más que todos los demás. ¿Puede salir p < 0.05 a dos lados?* Respuesta: no. Solo hay 20 maneras de repartir seis hogares en dos grupos de tres, y dos son igual de extremas: 2/20 = 0.10. Con tan pocos casos, ningún resultado alcanza.

**La figura.** Ocho casas. Un sorteo le dio el programa a cuatro. La altura es el gasto diario.

- Sin programa: 10, 12, 13 y 17. Promedio 13.
- Con programa: 15, 18, 19 y 20. Promedio 18.
- Diferencia: 5 soles.

Si el programa no hizo nada, cada casa habría gastado lo mismo con la otra etiqueta. Entonces las etiquetas se pueden barajar. El botón "Barajar" las reparte de nuevo y deja caer un bloque blanco en la diferencia que sale. "Ver las 70" completa la montaña. Los bloques tan lejanos como 5, a cualquiera de los dos lados, se pintan de azul. Aquí no hay línea roja, porque el valor real no se conoce: el cero supuesto va en línea negra punteada.

**El principio.** p = (barajadas con diferencia de 5 o más, en cualquier dirección) / (barajadas posibles) = **4/70 = 0.057**

**Lo que descoloca, y enseña.** La prueba t con los mismos datos da 0.034. La baraja no llega a 0.05 y la t sí. La t es una aproximación a la baraja que mejora con más casos; con ocho hogares todavía se nota la distancia.

**Cuándo vale.** Cuando las etiquetas se repartieron por sorteo. Si la gente eligió participar, puedes barajar igual, pero el resultado ya no habla del efecto. Si el sorteo fue por manzanas, se barajan manzanas.

**Qué no dice.** Ni la probabilidad de que el programa no sirva, ni si 5 soles es mucho. Para lo primero hace falta Bayes, y para lo segundo, un intervalo y criterio.

**En R.**

```r
sin <- c(10, 12, 13, 17); con <- c(15, 18, 19, 20)
todos <- c(sin, con); obs <- mean(con) - mean(sin)

# Las 70 maneras de elegir a los cuatro con programa
dif <- combn(8, 4, function(i) mean(todos[i]) - mean(todos[-i]))
mean(abs(dif) >= abs(obs))                       # 0.057

t.test(con, sin, var.equal = TRUE)$p.value       # 0.034
```

Con muchos casos no se pueden listar todas: se barajan 10 000 y se reporta (1 + las extremas) / (1 + 10 000). Así nunca sale "p = 0", que es imposible.

**Tres moviendo la figura.**

1. Sube la casa de 15 hasta que p baje de 0.05. *Con 18 los cuatro con programa superan a todos los demás: p = 2/70 = 0.029.*
2. Baraja diez veces y luego mira las 70. ¿Cuál es el centro? *Cero.*
3. Quita una casa de cada grupo. ¿Cuál es el p más chico posible? *0.10.*

**Tres a mano.**

1. ¿De cuántas maneras se eligen 5 casas de 10? *252. El menor p a dos lados es 2/252 = 0.008.*
2. En 10 000 barajadas, 560 son tan extremas. ¿Qué reportas? *561/10 001 = 0.056.*
3. Traduce p = 0.05 a monedas. *log₂(1/0.05) = 4.3 caras seguidas.*

**Se apoya en** probabilidad condicional y sorteo. **Abre la puerta a** intervalo como lista, poder y contrafactual (4).
**Dónde leerlo.** [Cobb, 2007](https://journalpub.escholarship.org/tise/article/1792/galley/1235/download); [Greenland y otros, 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4877414).

### 3.5 Ficha completa: Verosimilitud

**La idea en una frase.** Los datos ya están fijos; la verosimilitud compara qué valores de la población los explican mejor.

**Pregunta para estudiar.** *Siete de diez hogares dicen que sí. ¿Cuánto mejor explica eso un 70 % real que un 50 %? 1.4 veces, 2.3 o 20.* Respuesta: 2.3. Con 70 de 100, la misma proporción, la ventaja sube a unas 3700 veces. El porcentaje no cambió; cambió cuánto pesa la evidencia.

**La figura.** Un eje con todos los porcentajes posibles, de 0 a 100. Encima, una curva azul: qué tan probable sería ver tus datos si la población fuera esa. El mango recorre el eje y muestra la altura en ese punto comparada con la cumbre. Al pasar de 10 a 40, 100 y 400 hogares, manteniendo 70 %, la cumbre no se mueve y el cerro se angosta.

**El principio.** L(p) = p^síes · (1 − p)^noes. La cumbre está en la proporción de tu muestra. Tocar p mueve el mango; tocar los exponentes enciende los hogares.

**Lo que no es.** No es la probabilidad de que p sea 70 %. El área bajo la curva no es 1 (con 7 de 10 y su factor binomial es 0.09). Para volverla probabilidad hay que multiplicarla por lo que creías antes: eso es Bayes.

**Lo que une.** Un cerro angosto significa poco error. Más adelante, en el 15, se mide esa curvatura y sale justo √(p(1 − p)/n), el error estándar del capítulo 1:

| Hogares | Curvatura en la cumbre | 1/√curvatura | Fórmula del capítulo 1 |
|---|---|---|---|
| 10 | 47.6 | 0.145 | 0.145 |
| 100 | 476 | 0.046 | 0.046 |
| 400 | 1905 | 0.023 | 0.023 |

**Cuándo vale.** Si los hogares son independientes y el modelo es el correcto. En una muestra por conglomerados la curva sale más angosta de lo que debería. Con pesos se usa una pseudoverosimilitud, y su varianza se calcula de otra manera (13).

**En tus encuestas.** Para saber cuántas personas venden en un mercado, marcas a 10. Otro día cuentas a 20 y 4 están marcadas. ¿Cuántas hay? La cumbre cae en 50 (49 empata), y la curva baja muy lento hacia la derecha: hasta 127 todavía son razonables, usando el corte de 95 % de la razón de verosimilitud. El número solo, sin la curva, engaña. El conteo 10, 20 y 4 viene de [MIT 18.05, lectura 10b](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class10-prep-b.pdf), que lo cuenta con animales.

**En R.**

```r
L <- function(p, si, n) dbinom(si, n, p)
L(0.7, 7, 10) / L(0.5, 7, 10)                    # 2.28
curve(L(x, 7, 10), 0, 1)
optimize(L, c(0, 1), si = 7, n = 10, maximum = TRUE)$maximum   # 0.7

# El mercado: 10 marcadas, 20 contadas, 4 con marca
N <- 26:300; v <- dhyper(4, 10, N - 10, 20)
N[v > max(v) - 1e-12]                            # 49 y 50
range(N[2 * log(max(v) / v) < qchisq(0.95, 1)])  # 31 a 127
```

**Tres moviendo la figura.**

1. Con 7 de 10, busca los valores cuya altura es al menos un octavo de la cumbre. *Del 38 % al 92 %, más o menos.*
2. Pasa a 40 hogares con 28 síes. ¿Cuántas veces mejor explica 70 % que 50 %? *Unas 27.*
3. Compara 7 de 10 con 70 de 100. ¿Se movió la cumbre? *No, solo se angostó.*

**Tres a mano.**

1. Tres hogares y tres síes. ¿Cuánto vale L en 0.5 y en 1? *0.125 y 1.*
2. ¿Qué valor explica mejor 3 de 3? ¿Lo reportarías? *100 %. No: con tan pocos casos, el máximo se va al borde.*
3. Dos focos duran 2 y 3 años y supones L(λ) = λ² e^(−5λ). ¿Dónde está la cumbre? *En 2/5. Esta espera al 7, porque pide una derivada.*

**Se apoya en** probabilidad condicional. **Abre la puerta a** estimación bayesiana, regresión logística e información de Fisher.
**Dónde leerlo.** MIT 18.05, clase 10; [Magnusson](https://rpsychologist.com/likelihood).

### 3.6 Especificación: el intervalo como lista de valores no descartados

- **Datos:** 312 de 600 dicen que sí, 52 %.
- **Se mueve:** el valor supuesto, sobre el eje de 44 a 60 %. Cada posición calcula su valor p y deja un punto en la curva.
- **Se ve:** una curva que llega a 1 en 52 % y baja a los dos lados. Una raya a la altura de 0.05. Donde se cruzan, los extremos: **48.0 y 56.0**.
- **Dos momentos que enseñan:** en 50 %, p = 0.33. Mucha gente se detiene ahí y escribe "no hay mayoría". Pero 54 % tiene el mismo p, porque está igual de lejos del 52 %. Los datos tampoco descartan eso.
- **Control de confianza:** al bajar la raya a 0.01 el intervalo se ensancha. Corrige de paso el error de creer que uno de 90 % es más ancho.
- **Frase de cierre:** "Los datos son compatibles con valores entre 48 y 56 %; los más compatibles están cerca de 52".
- **Segundo cuadro:** dos encuestas cuyos intervalos se tocan. Si los errores son iguales, cuando apenas se tocan la diferencia tiene p = 0.006. Que se superpongan un poco no quiere decir que no haya diferencia ([Knol y otros, 2011](https://pmc.ncbi.nlm.nih.gov/articles/PMC3088813)).

### 3.7 Texto y números para las fichas breves

- **De cada 100 hallazgos, cuántos son ciertos.** Mil programas evaluados; supón que 100 sirven. Con 80 % de poder y corte de 0.05 se anuncian 125: 80 ciertos y 45 falsos, 36 % falsos. Con 20 % de poder se anuncian 65 y 69 % son falsos. El árbol se dibuja con mil puntos, no con porcentajes.
- **"No significativo" no es "no hay".** Dices antes cuál es el efecto más chico que importa, por ejemplo 3 puntos. Encuentras 1, con error de 1.2. El intervalo del 90 % va de −1.0 a 3.0 y cabe apenas entre −3 y 3: puedes decir que, si hay efecto, es menor de lo que importa. La lógica es la de [Lakens (2017)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5502906/).
- **Muchas comparaciones.** Cinco valores p: 0.001, 0.012, 0.021, 0.040 y 0.30. Sin corregir pasan cuatro. Con Bonferroni pasa uno. Con Benjamini-Hochberg pasan tres claros y el cuarto queda en el borde, en 0.05 exacto. En R: `p.adjust(p, "BH")`.
- **Por qué t y no z.** Si usas 1.96 con la desviación de tu propia muestra, el intervalo "del 95 %" cubre 87.8 % con 5 casos, 91.8 % con 10, 94.0 % con 30 y 94.7 % con 100. La t agranda el multiplicador para compensar: 2.78, 2.26, 2.05 y 1.98.
- **Por qué R no da lo mismo que tu fórmula.** En su libro, 210 de 350 da un intervalo a mano y otro con `prop.test`, sin explicación. Son dos métodos. A mano (Wald), de 54.9 a 65.1. `prop.test` usa Wilson: de 54.8 a 65.0, o de 54.6 a 65.1 con la corrección que trae activada. Con 350 casos da igual; con 2 de 50, Wald llega a −1.4 %, que no existe, y Wilson da de 1.1 a 13.5 %. Con 30 casos y 10 % real, Wald cubre 81 %. [Agresti y Coull (1998)](https://math.unm.edu/~james/Agresti1998.pdf) recomiendan enseñar Wilson.
- **Bootstrap, cuándo no.** Usar los números de 2.5: ocho datos sesgados cubren 84 %, y remuestrear personas en una muestra por manzanas da 0.058 cuando el error real es 0.080.
- **Estimar con lo que ya sabías.** Antes de la encuesta crees que el apoyo anda por 45 %, con la firmeza de 100 entrevistas: Beta(45, 55). Sacas 30 de 50, 60 %. La nueva estimación es 50 %, con intervalo creíble de 42 a 58. Es un promedio ponderado: 100 entrevistas viejas y 50 nuevas. Si partes sin opinión, Beta(1, 1), da 59.6 %. Los números de la primera parte son del capítulo 3 de [Bayes Rules!](https://www.bayesrulesbook.com/chapter-3). Aquí sí se puede decir "hay 95 % de probabilidad de que esté entre 42 y 58, dado lo que creía antes".
- **Mirar antes de tiempo.** Si miras los datos cinco veces, cada 100 casos, y paras cuando p < 0.05, la falsa alarma sube de 5 a cerca de 14 % (simulado). Cinco caras y un sello dan p = 0.109 si planeabas seis lanzamientos y 0.031 si planeabas parar en el primer sello ([MIT 18.05, lectura 20](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/mit18_05_s22_class20-prep.pdf)). La verosimilitud es la misma en los dos casos.
- **Tres pruebas sobre una curva (15).** Con 60 de 100 contra 50 %: Wald da 4.17, puntaje 4.00 y razón de verosimilitud 4.03. Una mide la distancia en el eje, otra la pendiente y otra la altura. El intervalo de Wilson es la prueba de puntaje al revés: ahí se cierra la ficha 10.
- **Eficiencia (15).** En datos normales, la media varía menos que la mediana: su varianza es cerca de 64 % (2/π). La mediana desperdicia un tercio de la muestra. Con datos muy sesgados puede ser al revés, y eso también se muestra.

### 3.8 Figuras 3D que valen la pena

- **El cerro del poder.** Un eje es la cantidad de encuestas; otro, el efecto; la altura, el poder. Un plano horizontal en 80 % corta el cerro y deja a la vista la curva de combinaciones que alcanzan. Muestra de un golpe que la mitad de efecto pide cuatro veces la muestra. Va en la ficha 5.
- **El cerro de la verosimilitud.** Media y desviación en la base, altura para la verosimilitud. Va en el 15, partiendo de la página de Magnusson.
- Las demás figuras de este capítulo funcionan mejor planas. La baraja y la curva del intervalo perderían lectura en 3D.

## 4. Lo que conviene descartar

- **Otro bloque de simulaciones de intervalos y del límite central.** Ya hay cien redes en el capítulo 1 y él ya lo maneja.
- **Tablas de z, t y chi cuadrado, y el diagrama para elegir prueba.** Lo resuelve R, y no enseñan de dónde sale nada.
- **Los tamaños "chico, mediano y grande" de Cohen** para calcular muestra. Lakens desaconseja usarlos con ese fin.
- **Una calculadora de poder observado.** Repite el valor p.
- **Anunciar el fin del valor p.** No hay consenso, y él lo va a leer y reportar en su trabajo.
- **Factores de Bayes en la primera versión.** Dependen mucho de la alternativa elegida. Con la estimación bayesiana alcanza.
- **Citar "80 % de los profesores se equivoca" como dato firme.** Algunas muestras son chicas, y el diseño de una encuesta parecida, la de Hoekstra, está discutido.
- **Copiar de Seeing Theory.** El sitio avisa que está archivado y no vi una licencia en la página leída. Sirve como referencia.

## 5. Qué no se pudo comprobar y qué decide Gonzalo

**No leído o no comprobado**

- Los artículos se leyeron con una herramienta que resume la página. Conviene cotejar una cita literal antes de publicarla fuera de la app.
- Haller y Krauss, Vallecillos y Fidler se citan por la revisión de Castro Sotos. McDowell y Jacobs, por Weber y otros.
- Del estudio de SERJ solo se leyó el resumen. Uno de Batanero en el repositorio de Granada no abrió.
- El manual de muestreo de Naciones Unidas no se pudo leer en la parte de tamaño de muestra. La fórmula viene de un documento anterior de la misma serie de reuniones.
- No confirmé la licencia del libro de Lakens ni la de Bayes Rules!.
- No verifiqué el número de sección de Lohr para tamaño de muestra. El plan ubica el tema entre 2.3 y 2.7.
- La fórmula (1 + extremas) / (1 + barajadas) es práctica habitual, pero no la encontré escrita en las fuentes que leí.
- Lo que digo de su libro viene de las notas de la lectura del 21 de diciembre. Las correcciones que ya unió pueden haber resuelto parte.
- No se probó ninguna figura. Son especificaciones.

**Le toca a Gonzalo**

1. Si quiere que la ficha de tamaño de muestra sea también su calculadora de trabajo. Yo la haría así: es lo que más va a consultar.
2. Qué efectos de diseño usan en sus estudios. Con dos o tres reales, los ejemplos dejan de ser supuestos.
3. Si el 15 apunta a una maestría en estadística. Si no, bastan las fichas 1 a 3 y 5 de ese capítulo.

**Cruces con otros informes.** 03: condicional, Bayes, covarianza y límite central. 04 y 05: efecto de diseño, Rao-Scott y remuestreo por conglomerados. 07: efecto mínimo detectable. 08: errores robustos. 17: la apuesta antes de simular.
