# 02. Mapa de dependencias y prueba de entrada

Informe para la propuesta de Alejandría, 22 de diciembre de 2026 (hora de Lima). Compara el plan y la maqueta vigentes con lo que publican las plataformas de estudio y la investigación sobre diagnóstico.

**En una frase:** el plan ordena capítulos, pero Gonzalo se va a trabar entre fichas; conviene llevar las dependencias a ese nivel, agregar los eslabones que faltan y no dar por sabida la base solo porque maneja lo que está encima.

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

### 1. Completar el capítulo 1 con dos fichas breves que hoy están en otros capítulos
**Cambio:** agregar «Peso: a cuántos representa cada uno» y «Cuánta gente para un margen dado». Dentro de Error estándar, separar como paso propio «Varianza de un promedio».
**Por qué:** el plan promete que al terminar el capítulo 1 podrá leer las secciones 2.3 a 2.5 y 2.7 de Lohr. En el [índice del libro](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/6164b7d6439cb816538210ef/1633990614806/SDA+Table+of+Contents.pdf), la 2.4 es «Sampling Weights» y la 2.7 es «Determining the Sample Size». Los pesos están en el capítulo 2 de la app y el tamaño de muestra en el 3. Tal como está, la promesa no se cumple.
**Alcance:** las nuevas son fichas breves, sin modelo 3D. La primera versión no crece mucho.
**Esfuerzo:** bajo.

### 2. Que cada ficha y cada pregunta diga si es de «usar» o de «explicar»
**Cambio:** dos niveles por concepto. Acertar una pregunta de usar nunca da por sabida la explicación que está debajo.
**Por qué:** es el perfil de Gonzalo. Según la lectura de su libro, maneja el valor p, el poder, los errores tipo I y II, la ji cuadrado y la comparación de promedios. Las cinco descansan sobre esperanza y varianza, que le faltan. Las plataformas suponen que quien sabe lo de arriba sabe lo de abajo; con él esa suposición falla. En mi simulación, esa regla se equivoca en 3 % de lo que alguien no sabe cuando el conocimiento está ordenado, y en 56 % cuando alguien usa sin la base.
**Esfuerzo:** bajo si se decide antes de escribir las fichas; medio después.

### 3. Cambiar la regla de la prueba de entrada
**Cambio:** cinco preguntas sobre los cimientos del capítulo, casi todas de escribir un número, con «Todavía no lo sé» siempre visible y un «Seguro» o «Con dudas» después de responder. Lo que no se preguntó no se salta: hace una sola pregunta cuando él abre esa ficha.
**Por qué:** la maqueta usa opciones de tres. Acertar una así sube la probabilidad de que lo sepa de 50 % a 73 %; acertar una abierta, a 95 % (supuestos en la sección 2). Además, la maqueta pregunta dos veces por error estándar, ninguna por la fórmula de donde sale, y llama repaso a todo lo no fallado.
**Esfuerzo:** medio.

### 4. Agregar los conceptos puente que el temario no nombra
**Cambio:** seis fichas, casi todas breves:

| Ficha | Va en | Qué destraba |
|---|---|---|
| Independencia | 3 | La varianza de un promedio, el sorteo |
| Promedio dentro de un grupo (esperanza condicional) | 3 | Sesgo de selección, término de error, falta de respuesta |
| Variación entre grupos y dentro de grupos | 3 | Por qué ganan los estratos, correlación intraclase, panel |
| La proporción como promedio de ceros y unos | 1 | Casi todo lo que publica una encuesta |
| Estimador de razón | 2 | Linealización, promedios con conglomerados desiguales |
| Producto punto y ángulo recto | 6 | Proyección y ecuaciones normales |

**Por qué:** «Promedio dentro de un grupo» sostiene 22 fichas del grafo y el plan no la lista. Gonzalo ya tiene media idea: en su libro habla del promedio de Y para cada X.
**Esfuerzo:** medio.

### 5. Mover Bayes fuera del camino obligatorio
**Cambio:** el orden queda 1, probabilidad condicional, promedio dentro de un grupo, 4, y Bayes cuando quiera.
**Por qué:** ninguna otra ficha del grafo depende de Bayes. El capítulo 4 necesita comparar el promedio de quienes participaron con el de quienes no, y eso es una esperanza condicional.
**Esfuerzo:** bajo.

### 6. Partir los capítulos de profundización por ficha
**Cambio:** abrir el capítulo 13 por fichas y corregir la tabla «Qué matemática pide cada capítulo»:

| Capítulo | El plan pide | El grafo pide |
|---|---|---|
| 9 | 4 y 8 | También entre-dentro (3) y correlación intraclase (2), para errores agrupados |
| 10 | 8 | También asignación al azar (4) |
| 12 | 5, 7 y 11 | 7 y vector; las integrales no hacen falta para derivar en varias variables |
| 13 | 2 y 12 completos | Solo linealización usa cálculo. Réplicas, falta de respuesta, postestratificación y Rao-Scott, no |
| 14 | 6 | También covarianza (3), para componentes principales |

**Por qué:** por capítulos enteros, llegar al 13 exige unas 42 fichas. Por fichas, linealización pide 12 y réplicas 10. Gonzalo podría entender la varianza de sus encuestas por réplicas mucho antes de ver derivadas. Lohr solo pide cálculo en la [sección 9.1](https://static1.squarespace.com/static/5b7f148eec4eb7ee4ea24591/t/616db849e212d90e307ef812/1634580554847/SDA+Preface.pdf).
**Esfuerzo:** bajo.

### 7. «Quiero entender…» en vez de un mapa gigante
**Cambio:** en la portada, un botón «Quiero entender…» con unas ocho metas. Al elegir una, sale la lista corta de fichas que le faltan, en orden. En cada ficha, «Antes y después» muestra como máximo tres vecinas por lado.
**Por qué:** Khan Academy [quitó su mapa de conocimientos](https://support.khanacademy.org/hc/de/community/posts/360027982751/comments/360002975971) y explicó que la mayoría prefiere avanzar de forma lineal, un tema tras otro. Lo que sus usuarios extrañaban era ver para qué sirve cada cosa y cómo llegar a su meta. Una ruta corta responde a eso.
**Esfuerzo:** medio.

### 8. Volver a preguntar lo que se saltó
**Cambio:** lo saltado reaparece una vez en una sesión posterior, con otros números. Si falla, la ficha se abre completa.
**Por qué:** ALEKS observó que lo que está en el borde de lo aprendido es lo que [más rápido se olvida](https://www.mheducation.com/content/dam/mhe/research/prek-12/essa-tier-4/aleks-practical-perspective-knowledge-space-theory.pdf). También corrige un acierto de suerte.
**Esfuerzo:** bajo si ya existe el repaso (tema 18).

## 2. Hallazgos y evidencia

### Comprobado en las fuentes

**La teoría.** Un estado de conocimiento es el conjunto de problemas que alguien domina. Si unos son requisito de otros, muchas combinaciones quedan descartadas y con pocas preguntas se ubica a la persona. La «franja externa» es lo que ya está lista para aprender. La regla clásica pregunta por lo que tiene cerca de 50 % de probabilidad de acierto ([Doignon y Falmagne](https://arxiv.org/pdf/1511.06757)). En español hay un ejemplo de la [UC de Chile](https://lies.mat.uc.cl/wp-content/uploads/2017/08/DP_1704.pdf): con cinco problemas, solo 9 de 32 combinaciones son posibles.

**Cuánto se puede preguntar.**
- ALEKS usa [30 preguntas como máximo](https://www.mheducation.com/content/dam/mhe/research/prek-12/essa-tier-4/aleks-practical-perspective-knowledge-space-theory.pdf) para un curso de unos 300 a 600 temas, y en su prueba de ubicación la estimación cambia poco después de la décima.
- Otra prueba suya usa [16 preguntas para hasta 501 temas](https://educationaldatamining.org/EDM2024/proceedings/2024.EDM-industry.61/index.html). Aun así, 24 % de los temas quedó como «incierto», con 42 % de aciertos. Hace falta una categoría intermedia, no solo «sabe» o «no sabe».
- La mayoría de sus preguntas son abiertas, para que adivinar casi no cuente. Y calcula una mediana de [19 % de descuidos](https://www.mheducation.com/content/dam/mhe/research/prek-12/essa-tier-4/aleks-assessing-learning-space.pdf) en primaria: un fallo aislado tampoco es prueba firme.

**Cómo se arma un grafo.**
- Math Academy lo hace [a mano](https://justinmath.com/how-math-academy-creates-its-knowledge-graph/): unos 2 500 temas de 3 o 4 pasos cada uno.
- Sus autores se incomodan con [más de tres o cuatro requisitos directos](https://justinmath.com/math-academy-podcast-4-part-2/) por tema; uno recomienda uno o dos. Si alguien se traba, suele faltar un paso intermedio.
- Distinguen [requisito de práctica incluida](https://justinmath.com/individualized-spaced-repetition-in-hierarchical-knowledge-structures/): resolver algo avanzado no siempre repasa lo que pide.
- Ni las personas coinciden del todo. Con un protocolo escrito, el acuerdo en estadística llegó a [0.61](https://iris.unige.it/bitstream/11567/1143996/1/s10758-023-09682-6.pdf) (kappa).
- Un grafo hecho por IA necesita revisión. En [un estudio de este mes](https://arxiv.org/pdf/2612.15994), de 50 dependencias generadas se conservaron 23, se corrigieron 11 y se rechazaron 16. La revisión la hizo un solo autor.

**Qué falla en estos temas.**
- En 763 estudiantes, [después de un curso de estadística](https://www.stat.auckland.ac.nz/~iase/serj/SERJ6(2)_delMas.pdf), solo 12 % reconocía para qué sirve asignar al azar y 32 % que las muestras chicas varían más.
- En un estudio en [Chile](https://ddd.uab.cat/pub/edlc/edlc_a2013v31n2/edlc_a2013v31n2p75.pdf), 3.2 % de un grupo de administración (31 alumnos) aplicó bien la varianza de una combinación de variables. Es el paso que separa «varianza» de «error estándar», y por eso merece ficha.
- Para entender la distribución muestral, los estudiantes tropezaban antes con [muestra, variación e histograma](https://files.eric.ed.gov/fulltext/ED474052.pdf). Los autores usaron una prueba previa para corregir eso primero.

**Preguntar antes también enseña, pero solo lo preguntado.** Un [metaanálisis](https://par.nsf.gov/servlets/purl/10511812) encontró un efecto de 0.54 desviaciones estándar en lo preguntado y de 0.04 en el resto. Arriesgar una respuesta ayudó más que solo leer la pregunta (0.65 contra 0.22). Las cinco preguntas deben caer en las ideas centrales.

**La seguridad importa.** El sistema de [certeza de Gardner-Medwin](https://docs.moodle.org/502/en/Using_certainty-based_marking) da más puntos a lo correcto y seguro, y castiga más lo equivocado y seguro. Aquí no hay puntos: solo se usa la distinción.

**«No lo sé» tiene un costo.** En un examen con penalización, esa opción [subió la fiabilidad pero metió un sesgo](https://pmc.ncbi.nlm.nih.gov/articles/PMC4639571/) por cautela: perjudicó más a quienes más sabían. En Alejandría no hay nota, pero no debe tratarse como fallo.

### Lo que calculé

**Una sola respuesta.** Parto de 50 % de probabilidad de que lo sepa y 10 % de descuidos.

| Pregunta acertada | Probabilidad de que lo sepa |
|---|---|
| Opción múltiple de tres | 73 % |
| Dos de opción múltiple de tres | 88 % |
| Abierta (5 % de acierto por suerte) | 95 % |

Con 19 % de descuidos, los valores son 71 % y 94 %. Respondiendo la prueba actual al azar, hay 87 % de probabilidad de acertar al menos una.

**Reglas comparadas.** Simulé 20 000 personas por regla sobre nueve conceptos del capítulo 1. Los requisitos dejan 32 estados posibles de 512. «Salto falso» es la parte de lo no sabido que la prueba deja saltar.

| Regla | Preguntas | Salto falso, saber ordenado | Salto falso, usa sin la base |
|---|---|---|---|
| Regla de la maqueta, aplicada a los nueve | 5 | 71 % | 73 % |
| Adaptativa con preguntas abiertas, infiere hacia abajo | 5 | 3 % | 56 % |
| **Propuesta:** 5 al entrar y 1 al abrir cada ficha restante | 5 + hasta 4 | 5 % | 5 % |

La maqueta sale tan mal sobre todo porque deja como repaso lo que nunca preguntó: con una pregunta de tres opciones por cada concepto, el salto falso baja a 33 %. La propuesta manda a ficha completa cerca de 10 % de lo que sí sabe; se arregla con un «Ya la tengo» dentro de la ficha. Si acertar por suerte sube a 15 %, los saltos falsos suben a 15 %: conviene que las preguntas sean de verdad abiertas.

### Lo que infiero
- El grafo es una propuesta mía, armada con el índice del plan, el orden del [curso 18.05 del MIT](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/calendar/) y los contenidos de Lohr. Ningún experto lo revisó y otra persona razonable movería algunas flechas.
- El estado de cada ficha («domina», «falta») sale de la lectura de su libro, no de una prueba.
- Los porcentajes de la simulación dependen de los supuestos. Sirven para comparar reglas, no para predecir a Gonzalo.

## 3. Listo para usar

### 3.1 Capítulo 1, visto como grafo

```mermaid
flowchart TD
  A["Población y muestra"] --> B["Muestra aleatoria simple"]
  B --> C["Esperanza"]
  C --> D["Varianza"]
  D --> E["Por qué n − 1"]
  D --> F["Varianza de un promedio"]
  F --> G["Error estándar"]
  G --> H["Proporción"]
  G --> I["Intervalo de confianza"]
  N["Normal, del 3"] --> I
  H --> J["Cuánta gente para un margen dado"]
  I --> J
  B --> K["Peso"]
  E -.-> G
  B --> L["Bootstrap"]
  L -.-> G
```

Línea llena: hace falta. Punteada: ayuda a deducir o sirve de puente.

**Un detalle del contenido.** «Varianza de un promedio» se explica primero con sorteos separados: cuatro casas (2, 4, 6 y 8) y dos elegidas con reposición dan varianza 2.5. Sin reposición da 1.67, y esa diferencia es la corrección por población finita. Se ve contando las seis muestras. La demostración con covarianzas queda para después.

### 3.2 Rutas hacia sus metas

Se descuenta lo que el libro muestra que domina.

| Quiero entender… | Fichas por ver | Ruta |
|---|---|---|
| El capítulo 2 de Lohr | 9 | Esperanza, varianza, n − 1, varianza de un promedio, error estándar, proporción, peso, intervalo, cuánta gente |

**Después de esa primera ruta**, cada meta suma poco:

| Quiero entender… | Fichas que suma | Ruta |
|---|---|---|
| Estratos (Lohr 3) | 5 | Condicional, promedio dentro de un grupo, entre y dentro, estratos, reparto |
| Conglomerados y encuestas complejas (Lohr 5 a 7), después de estratos | 9 | Covarianza, probabilidad de inclusión, Horvitz-Thompson, conglomerados, intraclase, efecto de diseño, bietápico, proporcional al tamaño, razón |
| Razón (Lohr 4, primera parte) | 2 | Covarianza, estimador de razón |
| Falta de respuesta (Lohr 8) | 6 | Condicional, promedio dentro de un grupo, probabilidad de inclusión, estratos, falta de respuesta, calibración |
| Varianza por réplicas (Lohr 9.2 y 9.3) | 3 | Estratos, conglomerados, réplicas |
| Varianza por linealización (Lohr 9.1) | 7 | Covarianza, razón, límite, derivada, derivada parcial, aproximación lineal, linealización |
| Por qué usé Rao-Scott | 7 | Condicional, promedio dentro de un grupo, entre y dentro, conglomerados, intraclase, efecto de diseño, Rao-Scott |
| Una regresión, para leerla con criterio | 8 | Condicional, promedio dentro de un grupo, covarianza, contrafactual, término de error, variable omitida, cuándo no controlar, errores robustos |
| De dónde sale la fórmula de la regresión | 10 | Vector, combinación, matriz, producto, sistemas, inversa, producto punto, proyección, ecuaciones normales, fórmula |
| Un experimento | 8 | Condicional, promedio dentro de un grupo, contrafactual, efecto promedio, sesgo de selección, sorteo, muestra para detectar, efecto mínimo |
| Diferencias en diferencias | 13 | Las cuatro primeras de un experimento y sesgo de selección; entre y dentro, conglomerados, intraclase; término de error, robustos, diferencias, tendencias, agrupados |

Hay un atajo para la fórmula de la recta con una sola variable: restar a cada dato su promedio. Queda una incógnita y bastan covarianza, límite, derivada y máximos y mínimos. Esto vuelve cierto lo que dice el plan, que el capítulo 7 alcanza; con dos incógnitas harían falta derivadas parciales, que están en el 12.

### 3.3 Prueba de entrada del capítulo 1

Cada error frecuente dice adónde ir. Respuestas comprobadas con código.

**1. Esperanza.** Sorteas una casa muchas veces. La que gasta 2 soles sale la mitad de las veces; la que gasta 4, el 30 %; la que gasta 10, el 20 %. ¿A qué promedio te acercas?
- Respuesta: **4.2**.
- Si pone 5.33, promedió las casas sin mirar qué tan seguido salen: abrir Esperanza.

**2. Varianza de un promedio.** El gasto por hogar tiene varianza 36. Sorteas 9 hogares, cada uno por separado, y promedias. ¿Qué varianza tiene ese promedio?
- Respuesta: **4**.
- 2 es el error estándar: tiene la idea, falta distinguirlo de la varianza (repaso). 12 divide entre la raíz de 9. 36 cree que promediar no cambia nada (ficha completa).

**3. Por qué n − 1.** Una población tiene varianza 12. Sacas muchas muestras de 4, sorteando cada caso por separado, y en cada una calculas la varianza dividiendo entre 4. ¿Cuánto te sale en promedio?
- Respuesta: **9**.
- 12 cree que dividir entre n ya acierta. 16 corrige hacia el lado contrario. 3 la confunde con la varianza del promedio.

**4. Peso.** En un distrito de 1 000 hogares entrevistas a 50 y el gasto promedio es 20. En otro de 4 000 entrevistas también a 50 y sale 10. ¿Cuál es el promedio de los 5 000 hogares?
- Respuesta: **12**.
- 15 trata a los dos distritos como si pesaran igual.

**5. Cuánta gente.** En una ciudad enorme, con 400 encuestas tu margen es de unos 5 puntos. ¿Cuántas necesitas en total para que sea de 2.5?
- Respuesta: **1 600**.
- 800 cree que el error baja al mismo ritmo que sube la muestra. 1 200 son las que faltan: es una lectura apurada, no un vacío; se le vuelve a preguntar.

Las demás fichas preguntan al abrirse. La de Intervalo debe hacerlo siempre: domina el tema, pero la sección 9.1.2 de su libro asigna probabilidad a un intervalo ya calculado.

### 3.4 Prueba de entrada del capítulo 4

**1. Condicional.** De 200 encuestados, 80 confían en el gobierno y 60 de ellos creen que la economía va bien. En total, 120 creen que va bien. Entre quienes creen que va bien, ¿qué porcentaje confía?
- Respuesta: **50 %**.
- 75 % dio vuelta la condición, el mismo cruce que aparece en 7.5 de su libro. 30 % es la proporción de los dos juntos.

**2. Promedio dentro de un grupo.** El 25 % de los hogares participó y gana 800 en promedio; el resto gana 1 200. ¿Cuál es el promedio de todos?
- Respuesta: **1 100**.
- 1 000 olvidó el tamaño de cada grupo.

**3. Sesgo de selección.** El programa le suma 2 puntos a cualquiera. Sin él, quienes participaron tendrían 5 y quienes no, 11. Comparas a los dos grupos después del programa. ¿Cuánto de la diferencia se debe a que ya eran distintos?
- Respuesta: **−6**.
- −4 es la diferencia que se observa: efecto de 2 más sesgo de −6. Es el error que más importa atrapar.

**4. Sorteo.** Repartes a 40 personas al azar y en un grupo quedan más mujeres. ¿Qué te dice eso?
- Respuesta: **puede pasar; el sorteo empareja en promedio, no en cada reparto**.
- Otras opciones: «el sorteo estuvo mal hecho», «ya no se puede comparar», «todavía no lo sé».

**5. Error de una diferencia.** Los promedios de dos grupos independientes tienen errores estándar de 3 y 4. ¿Cuál es el de su diferencia?
- Respuesta: **5**.
- 7 suma los errores; 25 se quedó en la varianza.

### 3.5 Qué preguntar al abrir los capítulos 2, 3 y 8

| Cap. | Pregunta | Respuesta | Error que revela |
|---|---|---|---|
| 2 | Sorteas 5 de 20 aulas y 10 de 40 alumnos en cada una. ¿Cuánto pesa cada alumno? | 16 | 8: suma los dos pesos de 4 en vez de multiplicarlos |
| 2 | Manzanas de 20 entrevistas e intraclase de 0.05. ¿Efecto de diseño? | 1.95 | 1: ignora el parecido entre vecinos |
| 2 | Estratos de 600 y 400 hogares, con desviación 10 y 30. ¿Cómo repartes 90 encuestas para el menor error? | 30 y 60 | 54 y 36: reparto proporcional |
| 3 | Dos grupos iguales con promedios 10 y 14, y varianza 5 dentro de cada uno. ¿Varianza de todos juntos? | 9 | 5: olvida la distancia entre grupos |
| 3 | Varianzas 4 y 9, covarianza 3. ¿Varianza de la suma? | 19 | 13: las trata como si no estuvieran relacionadas |
| 8 | El efecto real es 2. Dejas fuera una variable que pesa 3 y sube 0.5 por cada punto de X. ¿Qué coeficiente sale? | 3.5 | 2: cree que omitir no cambia nada |
| 8 | Covarianza entre X e Y de 6, varianza de X de 4. ¿Pendiente? | 1.5 | 0.67: dividió al revés |

Son semillas: cada capítulo necesita llegar a cinco y pasar por la revisión del tema 15.

### 3.6 Cómo decide la prueba

| Respuesta | Qué pasa con la ficha |
|---|---|
| Correcta y seguro | Se puede saltar; reaparece otro día con otros números |
| Correcta con dudas | Repaso: la figura y una pregunta más |
| Todavía no lo sé | Ficha completa, sin más preguntas |
| Equivocada con dudas | Ficha completa |
| Equivocada y seguro | Ficha completa, y va primero |
| No se preguntó | Una pregunta al abrirla |

Cuatro detalles de pantalla:
- **Explicaciones al final.** Hoy la explicación de la tercera pregunta ayuda a responder la cuarta, porque ambas son de error estándar.
- **El cierre propone un orden**, no una nota: «Empieza por Esperanza. Sigue con Varianza de un promedio. Peso te queda como repaso».
- **Nunca bloquea.** Se puede cerrar y entrar a cualquier ficha: la app es primero de consulta.
- **Un botón «Me perdí aquí» en cada ficha**, que muestra lo que esa ficha necesita. Si lo usa en una cuyos requisitos ya domina, falta un paso intermedio y hay que corregir el grafo.

Texto de entrada sugerido: «Cinco preguntas para saber por dónde te conviene empezar. Si no sabes una, dilo: también sirve».

### 3.7 Datos y código

Encabezado de una ficha:

```yaml
id: error-estandar
capitulo: 1
titulo: Error estándar
nivel: explicar            # usar | explicar
necesita: [var-promedio]   # tres como máximo
ayuda: [n-1, bootstrap]    # deducir o tender un puente; nunca bloquea
practica: [var-promedio]   # lo que se repasa al resolver esta
pregunta_al_abrir: ee-raiz
```

Reglas, probadas con el grafo de abajo:

```js
// necesita: { ficha: [fichas indispensables] }
export function ruta(meta, necesita, sabidas = new Set()) {
  const orden = [], enCurso = new Set(), visto = new Set();
  const entrar = (f) => {
    if (visto.has(f)) return;
    if (enCurso.has(f)) throw new Error(`Ciclo en ${f}`);
    if (!(f in necesita)) throw new Error(`Ficha desconocida: ${f}`);
    enCurso.add(f);
    necesita[f].forEach(entrar);
    enCurso.delete(f);
    visto.add(f);
    if (!sabidas.has(f)) orden.push(f);
  };
  [].concat(meta).forEach(entrar);
  return orden;
}

// resp: null si no se preguntó, o { acierta, seguro, noSe }
export function decide(resp) {
  if (!resp) return "preguntar-al-abrir";
  if (resp.noSe) return "completa";
  if (resp.acierta) return resp.seguro ? "saltar-y-volver-a-preguntar" : "repaso";
  return resp.seguro ? "completa-primero" : "completa";
}
```

Al construir la app conviene que una prueba falle si hay un ciclo, si un id no existe o si una ficha tiene más de tres requisitos.

### 3.8 El grafo completo

101 fichas y 154 dependencias, sin ciclos y con tres requisitos como máximo. Según su libro, domina 13, tiene 9 incompletas y le faltan 45; de 34 no hay evidencia.

Formato: `id | capítulo | título | necesita | ayuda a deducir | estado según su libro`.

```text
poblacion|1|Población y muestra|||domina
mas|1|Muestra aleatoria simple|poblacion||domina
esperanza|1|Esperanza|mas||falta
varianza|1|Varianza de un estimador|esperanza||falta
n-1|1|Por qué n − 1|varianza||incompleto
var-promedio|1|Varianza de un promedio|varianza|independencia,covarianza|falta
error-estandar|1|Error estándar|var-promedio|n-1,bootstrap|incompleto
proporcion|1|La proporción como promedio de ceros y unos|error-estandar||incompleto
intervalo|1|Intervalo de confianza|error-estandar,normal|tcl|incompleto
tamano-precision|1|Cuánta gente para un margen dado|intervalo,proporcion||incompleto
peso|1|Peso: a cuántos representa cada uno|mas||sin evidencia
bootstrap|1|Bootstrap|mas||domina
condicional|3|Probabilidad condicional|||falta
bayes|3|Teorema de Bayes|condicional||falta
independencia|3|Independencia|condicional||falta
promedio-grupo|3|Promedio dentro de un grupo (esperanza condicional)|esperanza,condicional|recta|falta
entre-dentro|3|Variación entre grupos y dentro de grupos|varianza,promedio-grupo||falta
covarianza|3|Covarianza y correlación|varianza||falta
normal|3|Normal y t|||domina
lgn|3|Ley de grandes números|error-estandar||incompleto
tcl|3|Teorema central del límite|error-estandar,normal||incompleto
valor-p|3|Valor p|error-estandar,normal|permutacion|domina
permutacion|3|Permutación|mas||domina
errores-1-2|3|Errores tipo I y II|valor-p||domina
poder|3|Poder|errores-1-2||domina
tamano-poder|3|Tamaño de muestra para detectar una diferencia|poder,dif-promedios||falta
ji-cuadrado|3|Ji cuadrado|valor-p|independencia|domina
contrafactual|4|Contrafactual y resultados potenciales|poblacion||falta
efecto-promedio|4|Efecto promedio|contrafactual,esperanza||falta
sesgo-seleccion|4|Sesgo de selección|efecto-promedio,promedio-grupo||falta
sorteo|4|Asignación al azar|sesgo-seleccion|independencia|falta
dif-promedios|4|Diferencia de promedios y su error|error-estandar||domina
emd|4|Efecto mínimo detectable|sorteo,tamano-poder||falta
sorteo-grupos|4|Sortear por manzanas o escuelas|emd,deff||falta
prob-inclusion|2|Probabilidad de inclusión|peso||sin evidencia
horvitz|2|Horvitz-Thompson|prob-inclusion,esperanza||falta
estratos|2|Estratos|error-estandar,peso|entre-dentro|incompleto
afijacion|2|Reparto de la muestra (Neyman)|estratos|lagrange|falta
conglomerado|2|Conglomerados|error-estandar,peso||incompleto
icc|2|Correlación intraclase|conglomerado,entre-dentro|covarianza|falta
deff|2|Efecto de diseño|icc|estratos|falta
bietapico|2|Muestreo bietápico|conglomerado,prob-inclusion|icc|sin evidencia
ppt|2|Probabilidad proporcional al tamaño|bietapico,horvitz||sin evidencia
razon|2|Estimador de razón|error-estandar,covarianza||falta
cubo|2|Método del cubo|horvitz,estratos|proyeccion|sin evidencia
vector|5|Vector|||sin evidencia
combinacion|5|Combinación lineal|vector||sin evidencia
matriz|5|Matriz como transformación|combinacion||sin evidencia
producto|5|Producto de matrices|matriz||sin evidencia
base|5|Base e independencia lineal|combinacion||sin evidencia
determinante|5|Determinante|matriz||sin evidencia
sistemas|6|Sistemas y eliminación|matriz||sin evidencia
inversa|6|Inversa|sistemas,producto|determinante|sin evidencia
rango|6|Rango|sistemas,base||sin evidencia
producto-punto|6|Producto punto y ángulo recto|vector||sin evidencia
proyeccion|6|Proyección|producto-punto,combinacion||sin evidencia
ec-normales|6|Ecuaciones normales|proyeccion,inversa||sin evidencia
limite|7|Límite|||sin evidencia
derivada|7|Derivada|limite||sin evidencia
cadena|7|Regla de la cadena|derivada||sin evidencia
optimizacion|7|Máximos y mínimos|derivada||sin evidencia
recta|8|Recta de regresión: leerla|||domina
multiple|8|Regresión múltiple: mantener constante|recta||domina
interaccion|8|Interacción|multiple||domina
termino-error|8|Término de error|recta,promedio-grupo||falta
minimos-cuadrados|8|De dónde sale la fórmula|recta,ec-normales|optimizacion,covarianza|falta
omitida|8|Variable omitida|multiple,covarianza,termino-error||falta
fwl|8|Frisch-Waugh-Lovell|multiple,covarianza|proyeccion|falta
malos-controles|8|Cuándo no controlar|omitida,contrafactual||falta
robustos|8|Errores robustos|termino-error,error-estandar|producto|falta
panel|9|Panel y efectos fijos|multiple,entre-dentro||falta
did|9|Diferencias en diferencias|interaccion,sesgo-seleccion||falta
paralelas|9|Tendencias paralelas|did||falta
agrupados|9|Errores agrupados|robustos,icc||falta
emparejamiento|10|Emparejamiento|sorteo,omitida||falta
rd|10|Regresión discontinua|interaccion,sorteo||falta
iv|10|Variables instrumentales|sorteo,omitida||falta
late|10|Efecto promedio local|iv||falta
integral|11|Integral|limite||sin evidencia
tfc|11|Teorema fundamental del cálculo|integral,derivada||sin evidencia
densidad|11|Densidad|integral|normal|sin evidencia
esperanza-continua|11|Esperanza continua|densidad,esperanza||sin evidencia
parcial|12|Derivada parcial|derivada||sin evidencia
gradiente|12|Gradiente|parcial,vector||sin evidencia
lagrange|12|Multiplicadores de Lagrange|gradiente,optimizacion||sin evidencia
taylor-1|12|Aproximación lineal (Taylor de primer orden)|parcial||sin evidencia
taylor-n|12|Taylor completo|taylor-1,cadena||sin evidencia
linealizacion|13|Linealización y método delta|razon,taylor-1||falta
replicas|13|Réplicas: jackknife y bootstrap de encuestas|bootstrap,estratos,conglomerado||falta
falta-respuesta|13|Falta de respuesta|prob-inclusion,promedio-grupo|sesgo-seleccion|falta
calibracion|13|Postestratificación y calibración|falta-respuesta,estratos|lagrange|falta
rao-scott|13|Rao-Scott|deff,ji-cuadrado||falta
val-propios|14|Valores y vectores propios|determinante,sistemas||sin evidencia
espectral|14|Teorema espectral|val-propios,producto-punto||sin evidencia
pca|14|Componentes principales|espectral,covarianza||sin evidencia
svd|14|SVD|espectral,rango||sin evidencia
verosimilitud|15|Verosimilitud|condicional,densidad,optimizacion||falta
consistencia|15|Consistencia|lgn||falta
cramer-rao|15|Cota de Cramér-Rao|verosimilitud,covarianza,esperanza-continua||falta
transformacion-va|15|Transformar una variable|densidad,tfc,cadena||falta
tcl-demo|15|Límite central, demostrado|tcl,taylor-n,esperanza-continua||falta
```

## 4. Lo que conviene descartar

- **Un motor adaptativo con probabilidades.** ALEKS lo ajusta con muchísimos datos; [un solo estudio](https://link.springer.com/doi/10.1007/s40593-019-00176-0) usó 742 851 evaluaciones. Con un solo usuario los números serían inventados, y ya se vio que inferir hacia abajo falla con este perfil.
- **Una prueba inicial larga de toda la app.** Math Academy usa una de [30 a 45 minutos](https://mathacademy.com/how-it-works). Para una app de consulta es una barrera; alcanza con cinco por capítulo.
- **Dibujar las 101 fichas en una sola pantalla.** Se ve bien y orienta poco. En [un curso universitario](https://arxiv.org/html/2504.16966v1) con árboles de habilidades, pocos estudiantes los usaron directamente; lo que más mejoró fueron los ejercicios. Puede existir como lámina, no como navegación.
- **Candados.** Ninguna ficha debe quedar cerrada por no haber pasado otra.
- **Decidir con una sola pregunta de opción múltiple.**
- **Aceptar dependencias generadas por IA sin revisión**, incluidas las de este informe.

## 5. Límites y decisiones

**Lo que no pude leer o comprobar**
- Leí las páginas con una herramienta que extrae el texto y responde sobre él, no en su diseño original. De los documentos más largos (Doignon y Falmagne, el metaanálisis, las lecturas del MIT) quedó sin leer el tramo final.
- Del libro de Math Academy solo vi el índice y los primeros capítulos; no llegué a los del diagnóstico. Lo que cito viene de sus otras páginas.
- De Lohr leí el prefacio y el índice publicados por la autora, no los capítulos. Qué concepto usa cada sección es inferencia mía.
- El estudio de este mes sobre grafos usa estudiantes simulados.
- No probé las preguntas con nadie. Falta ver si se entienden y cuánto toman.
- El número final de fichas depende de los temas 01 y 03 a 10. Si cambian, hay que rehacer las rutas; el código de 3.7 las recalcula.

**Lo que le toca decidir a Gonzalo**
1. **Si acepta dos niveles por concepto.** Recomiendo que sí: es lo que evita que la app le diga que ya sabe justo lo que quiere entender.
2. **Qué meta va después del capítulo 1.** Si le urge su trabajo, estratos y réplicas; si le atrae más la evaluación de impacto, el experimento. Ambas comparten condicional y promedio dentro de un grupo, así que puede decidirlo más tarde.
3. **Qué sabe de matrices, derivadas y pesos.** Su libro no lo muestra. Lo dirán las pruebas de los capítulos 2, 5 y 7.
