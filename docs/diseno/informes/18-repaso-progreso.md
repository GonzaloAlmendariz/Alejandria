# 18. Repaso espaciado y medición del progreso

Informe para la síntesis de Alejandría. 23 de diciembre de 2026.

**En breve.** El repaso conviene, pero en matemática ayuda menos de lo que dice hoy el plan. Alcanza con una regla corta: volver a preguntar a los 2, 7, 21, 60 y 120 días. «Dominada» debería pedir un acierto después de tres semanas sin ver la ficha. Y hay un riesgo que no habíamos visto: Safari puede borrar todo el avance mientras Gonzalo no entra.

## 1. Lo que cambiaría en la propuesta

Ordenado por impacto.

| N.º | Cambio | Dónde | Esfuerzo |
|---|---|---|---|
| 1 | Que el avance no dependa de una pestaña de Safari | Tecnología del plan, fila «Avance» | Bajo |
| 2 | Dominada = acertar tras 21 días o más, con dos tipos de pregunta | Plan, «Cómo sostener el hábito» | Bajo |
| 3 | Escalera 2-7-21-60-120 en lugar de tres preguntas al azar | Repaso al empezar a estudiar | Bajo |
| 4 | La pregunta de repaso no dice de qué ficha viene | Pantalla de repaso | Bajo |
| 5 | Marcar qué tan seguro estás antes de ver la respuesta | Todos los ejercicios | Medio |
| 6 | Pantalla de vuelta sin cuentas pendientes | Portada | Bajo |
| 7 | Corregir la cifra de evidencia que cita el plan | Plan, mismo apartado | Bajo |
| 8 | El faro como mapa de avance | Portada o pantalla propia | Medio |

**1. Proteger el avance.** El plan lo guarda en el navegador. Safari borra IndexedDB y LocalStorage de un sitio tras siete días de uso del navegador sin tocar ese sitio. Si Gonzalo sigue usando Safari para otras cosas y deja Alejandría dos semanas, puede volver a una app vacía. Pedir almacenamiento persistente no basta, según un reporte de 2023. Las apps añadidas al Dock del Mac o a la pantalla de inicio del iPad sí están exentas. Cambio concreto: usarla instalada desde el primer día (Dock, o Electron como sus otras apps) y escribir un respaldo automático al terminar cada sesión. Debe estar instalada antes de empezar, porque al pasarla al Dock Safari no copia lo guardado.

**2. Endurecer «dominada».** El plan pide resolver los ejercicios en dos días distintos. Pueden ser lunes y martes, y eso solo muestra que la ficha está fresca. En un experimento con 431 universitarios que resolvían problemas de probabilidad, acertar un problema no aumentó de forma significativa la probabilidad de acertar después. La regla nueva:

- tres aciertos sin ayuda, en tres días distintos;
- al menos dos tipos de pregunta (calcular, predecir con la figura, elegir el método, explicar);
- al menos uno de esos aciertos tras 21 días o más sin practicar la ficha;
- el último intento, bien.

Si después falla, pasa a «por afirmar» y vuelve en dos días. No regresa a cero.

**3. Escalera fija, sin algoritmo aprendido.** Probé FSRS, el algoritmo abierto que usa Anki, contra una escalera simple. En los seis estudiantes simulados la escalera rindió igual o un poco mejor (sección 3.2). Además cabe en 40 líneas, no pide una librería y se puede explicar en una frase.

**4. Repaso sin rótulo.** Si la pregunta dice «Error estándar», ya regaló la mitad de la respuesta. El repaso muestra solo el problema y mezcla capítulos. En un [ensayo con 54 aulas de matemática](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf), mezclar tipos de problema dio 61 % contra 38 % un mes después.

**5. Seguridad antes de la respuesta.** Tres botones: «Voy adivinando», «Creo que sí», «Seguro». Sirve para dos cosas: no contar como sabido un acierto de suerte, y mostrar cada tanto si su seguridad coincide con sus aciertos. Lo que marcó como seguro y falló es lo más útil de revisar.

**6. Vuelta sin deuda.** Tres preguntas y seguir donde quedó. No se muestran días de ausencia, pendientes acumulados ni rachas. El texto completo está en 3.4.

**7. Corregir la cifra.** El plan dice que recordar y espaciar tienen «efectos medios de 0.50 y 0.74». Son promedios de muchas materias. En matemática, el metaanálisis específico encontró 0.28 para espaciar y 0.18 para responder preguntas frente a releer, y este último no se distingue de cero. Texto propuesto: «Espaciar el repaso ayuda también en matemática, con un efecto pequeño a mediano (0.28). Responder de memoria en vez de releer es prometedor, pero en matemática todavía no está demostrado».

**8. El faro como mapa.** La portada ya divide el faro en roca, cuadrado, octágono y cilindro. Cada ficha puede ser un bloque de su parte: contorno si no se ha visto, tramado si está en marcha, plano si está dominada. No lleva porcentaje. El amarillo no se usa aquí, porque en la maqueta significa «esto se mueve».

## 2. Hallazgos y evidencia

### 2.1 Espaciar en matemática

| Estudio | Qué encontró | Lectura |
|---|---|---|
| [Murray y otros, metaanálisis de matemática](https://eric.ed.gov/?id=EJ1478558) | Espaciar: g = 0.28 (27 estudios, 53 efectos). Preguntas frente a releer: g = 0.18, intervalo que cruza cero | La mejor referencia para esta app. La [tesis de Murray](https://etheses.whiterose.ac.uk/id/eprint/38200/1/Murray_203019759_CorrectedThesisClean.pdf) da el intervalo: 0.188 a 0.376 |
| [Cálculo para ingeniería](https://link.springer.com/article/10.1007/s10648-022-09677-2) | 180 estudiantes: 77 % espaciado, 71 % junto (g = 0.32) | Efecto real y modesto, con contenido parecido al suyo |
| [Nueve cursos de ciencias](https://stemeducationjournal.springeropen.com/articles/10.1186/s40594-024-00468-5) | Cálculo fue el más claro. Estadística para Psicología, sin efecto significativo | Freno al entusiasmo: el curso más cercano a su temario no mejoró |
| [Precálculo, academia militar](https://link.springer.com/article/10.1007/s11251-024-09680-w) | Diez minutos por semana; seis meses después, 81.6 % contra 77.3 % en lo repasado | Dosis pequeña, efecto pequeño, y no quitó tiempo a lo nuevo |
| [Permutaciones, 235 universitarios](https://pmc.ncbi.nlm.nih.gov/articles/PMC7201105) | Ningún efecto de espaciar 1 u 11 días | Resultado en contra que conviene citar |
| [Emeny, Hartwig y Rohrer](https://www.Gwern.net/doc/psychology/spaced-repetition/2021-emeny.pdf) | d = 0.61 y 0.39; quienes practicaron todo junto se creyeron mejor de lo que estaban | Escolares de 11 y 12 años |
| [Repaso en aula, todas las materias](https://pmc.ncbi.nlm.nih.gov/articles/PMC12189222/) | d = 0.54; en matemática los efectos tienden a ser menores | Coincide con Murray |

**¿Intervalos que crecen o iguales?** Una [revisión de 29 estudios](https://ifp.nyu.edu/2020/journal-article-abstracts/s10648-020-09572-8/) no halló diferencia (g = 0.034), salvo cuando hay muchas repeticiones, donde gana crecer. Elijo crecer por una razón práctica: con intervalos fijos la cola no deja de aumentar. En la simulación, preguntar cada siete días llegó a acumular 29 fichas pendientes de 36.

**¿Por qué esos números?** Para recordar algo un año, el mejor intervalo fue [5 a 10 % de ese plazo](https://pubmed.ncbi.nlm.nih.gov/19076480/), unas tres a cinco semanas; para una semana, 20 a 40 %, o sea uno a tres días. Ese estudio usó datos sueltos, no matemática. Los escalones de 2 y 21 días salen de ahí por inferencia mía; 7, 60 y 120 completan la escalera.

### 2.2 Algoritmos y licencias

| Algoritmo | Licencia leída | ¿Para Alejandría? |
|---|---|---|
| Escalera (tipo Leitner) | Es una regla, no un programa | **Sí** |
| [FSRS](https://www.github.com/open-spaced-repetition/free-spaced-repetition-scheduler), en TypeScript como ts-fsrs 5.4.2 | MIT, comprobada en el archivo del paquete | Guardarlo como opción futura |
| SM-2 | [SuperMemo](https://www.supermemo.com/en/wp-json/wp/v2/posts/34058) permite usarlo en otros programas con su aviso de derechos | No aporta nada sobre la escalera |
| [Half-life regression](https://gitee.com/mirrors_duolingo/halflife-regression), de Duolingo | MIT (leída en un espejo del repositorio) | No: es para vocabulario |
| [Math Academy](https://www.justinmath.com/individualized-spaced-repetition-in-hierarchical-knowledge-structures) | La implementación es privada | La idea interesa, el código no está |

FSRS predice mejor que SM-2 en una [comparación con unos 350 millones de repasos](https://expertium.github.io/Benchmark.html), aunque su autor aclara que no hay forma del todo justa de compararlos. Esos repasos vienen de Anki, donde predominan las tarjetas de memoria (esto último es inferencia mía). Con sus valores de fábrica, si todo sale bien, los intervalos son 2, 11, 46, 163 y 497 días. Un año y cuatro meses sin tocar la correlación intraclase me parece demasiado para alguien que la usa en campo.

De Math Academy queda una idea para más adelante: practicar un tema avanzado repasa los básicos que contiene. Su autor reconoce que no hay estudios académicos del sistema.

### 2.3 Cuándo algo está dominado

- **Un acierto dice poco.** En [tres experimentos con problemas de probabilidad](https://ifp.nyu.edu/2020/journal-article-abstracts/s10648-020-09528-y/), volver en tres sesiones distintas superó a hacer todo en una, con un efecto pequeño (d = 0.28).
- **Pedir más aciertos seguidos ayuda poco y se diluye.** En [ALEKS](https://jedm.educationaldatamining.org/index.php/JEDM/article/download/900/253), con 1.4 millones de datos, una exigencia más alta mejoró la retención casi siempre en menos de dos puntos. La diferencia fue mayor cuando el estudiante había empezado fallando.
- **Las reglas simples bastan.** [Pelánek](https://www.fi.muni.cz/~xpelanek/publications/mastery-modeling.pdf) recomienda separar cuánto sabes de cuánta evidencia hay, y no espera que los modelos complejos mejoren mucho la predicción.
- **Cuenta la prueba mezclada.** [Khan Academy](https://support.khanacademy.org/hc/tr/articles/5548760867853) solo da el nivel máximo en una evaluación con varios temas, y al fallar baja un nivel, no todos.

De ahí sale la regla: más distancia y más variedad en lugar de más repeticiones.

### 2.4 Lo que crees saber y lo que sabes

- Universitarios que predijeron su nota en matemática [esperaban 53 y sacaron 28](https://pmc.ncbi.nlm.nih.gov/articles/PMC4451238), la mayor distancia entre las tres materias evaluadas.
- Preguntar la seguridad por ejercicio funciona y se acepta bien: en [336 escolares](https://link.springer.com/article/10.1007/s10649-015-9660-9), seguridad y aciertos se correlacionaron en 0.55. El estudio no midió si la calibración mejora con el tiempo.
- Hacer pruebas de práctica no corrige solo el problema: en [341 estudiantes de biología](https://pmc.ncbi.nlm.nih.gov/articles/PMC8442020) la ventaja apareció en el primer examen y no en los demás.
- En [487 estudiantes españoles](https://revistas.um.es/rie/article/download/384031/285221/1472491), la sobrestimación se concentró en quienes tenían menor rendimiento.

Todo esto describe el problema. No encontré prueba firme de que mostrar un gráfico de calibración mejore el aprendizaje en matemática. Lo propongo porque cuesta poco y porque a él, que trabaja con errores estándar, le habla en su idioma.

### 2.5 Pantallas de progreso

- Un [repaso de 38 estudios](https://arxiv.org/abs/2312.15042) no halló evidencia de que los tableros de aprendizaje mejoren el rendimiento. Sí aumentan la participación. Un tablero elegante no enseña; hay que hacerlo pequeño.
- Registrar el avance hacia una meta ayuda a cumplirla: [138 estudios, d = 0.40](https://eprints.whiterose.ac.uk/id/eprint/87431/), en metas de todo tipo.
- Las rachas motivan mientras duran y [desaniman cuando la app muestra que se rompieron](https://knowledge.insead.edu/marketing/consumer-streaks-are-motivating-key-keeping-them-alive). El plan ya las descarta, con razón.
- El inicio de semana, de mes o la vuelta de vacaciones [favorece retomar](https://faculty.wharton.upenn.edu/wp-content/uploads/2014/06/Dai_Fresh_Start_2014_Mgmt_Sci.pdf): las visitas a un gimnasio universitario subieron 24 % el primer día tras un receso. Es un dato observacional, pero sugiere tratar la vuelta como comienzo.
- Un retraso no lo arruina todo. En [Quantum Country](https://notes.andymatuschak.org/z5UfUeuEkvxPdAvMcpVPPew), lo que el lector había recordado al leer se recordaba 86 % a la semana y 82 % a los dos meses. Lo que ya había fallado cayó de 84 a 56 %. Su autor llama preliminares a estos datos. La lección: al volver, primero lo que estaba flojo.

### 2.6 El borrado en Safari

- [WebKit](https://webkit.org/?p=10218): se borra lo guardado por el sitio tras siete días de uso de Safari sin interacción. Son días de uso del navegador, no de calendario. La [página vigente](https://webkit.org/tracking-prevention/) lo mantiene.
- [Mozilla](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) confirma la regla y no registra una equivalente en Chrome ni Firefox. Se aplica cuando está activa la protección contra rastreo de Safari.
- En el [registro de errores de WebKit](https://bugs.webkit.org/show_bug.cgi?id=209563), un desarrollador cuenta que el borrado ocurre incluso con permiso persistente. Un ingeniero de Apple confirma ahí que las apps del Dock están exentas. El caso seguía abierto en julio de 2025.
- Al añadir una web al Dock, Safari [solo copia las cookies](https://webkit.org/blog/14205/news-from-wwdc23-webkit-features-in-safari-17-beta/).

## 3. Listo para usar

### 3.1 Qué se repasa y cuándo

**Entra al repaso** la ficha que Gonzalo estudió o respondió en la prueba de entrada. La que solo consultó no entra. Leer no es recordar, y convertir cada consulta en tarea castigaría el uso principal de la app. En la ficha consultada hay un botón, «Quiero recordarla», que la agrega.

**La nota sale de lo que pasó**, no de una autoevaluación:

| Qué pasó | Efecto |
|---|---|
| Bien, sin ayuda, «Creo que sí» o «Seguro» | Sube un escalón |
| Bien, pero «Voy adivinando» | Se queda donde está |
| Bien con pista o tras ver la fórmula | Como si no hubiera salido |
| Mal | Baja un escalón y vuelve en 2 días |
| Bien después de un retraso largo | Salta los escalones que ese tiempo ya cubrió |
| Bien y «Seguro» en la prueba de entrada | Empieza en 7 días |

**Cuándo aparece:** solo al elegir «Estudiar», nunca al consultar. Son tres preguntas como máximo. Primero las fichas que necesita la siguiente lección, luego las más atrasadas, de capítulos distintos si se puede. Al terminar hay dos botones: «Seguir con la ficha nueva» y «Otras tres».

El código está en `18-repaso/algoritmo.mjs`, con sus pruebas en `pruebas.mjs`. Todo el estado se calcula desde el historial de intentos, así que se puede cambiar la regla sin perder nada.

### 3.2 La simulación

**Qué simulé.** Seis meses, tres sesiones por semana, una ficha nueva cada dos sesiones, tope de tres preguntas y una pausa de 14 días después de la semana 10. Usé 500 repeticiones por caso. Para no evaluar FSRS solo con sus propias ecuaciones, hay dos tipos de estudiante:

- **A:** modelo de activación de [Pavlik y Anderson](https://www.gwern.net/docs/www/act-r.psy.cmu.edu/f4b85d71f1bd93309c094119607097a071bb09e3.pdf), con sus valores publicados salvo el umbral, que ajusté para tener tres niveles de dificultad.
- **B:** ecuaciones de FSRS con memoria más frágil, lo que en principio favorece a FSRS.

**Recuerdo medio al final de los seis meses**

| Estudiante | Sin repaso | Tres al azar (plan actual) | FSRS de fábrica | Escalera propuesta |
|---|---|---|---|---|
| A, fácil | 38 % | 90 % | 92 % | **94 %** |
| A, medio | 19 % | 79 % | 82 % | **86 %** |
| A, difícil | 8 % | 63 % | 61 % | **69 %** |
| B, fácil | 64 % | 88 % | 91 % | **92 %** |
| B, medio | 58 % | 85 % | 89 % | **91 %** |
| B, difícil | 51 % | 82 % | 87 % | **90 %** |
| Preguntas en total | 0 | 207 | 146 a 195 | 158 a 196 |

La última fila de la escalera equivale a dos o tres preguntas por sesión. El margen de cada promedio por el azar de la simulación es menor a medio punto.

**Qué se puede concluir.** La escalera rinde más que preguntar al azar en los seis casos, y con menos preguntas. FSRS no justifica su complejidad para unas 180 respuestas. No probé FSRS ajustado a datos personales, que sería su mejor versión.

**Qué no se puede concluir.** Los estudiantes son inventados. Los porcentajes no predicen cuánto recordará Gonzalo, solo comparan reglas en igualdad de condiciones. El 19 % «sin repaso» supone que tampoco usa las fichas en el trabajo.

**La regla de dominio**

| Estudiante | Regla | Probabilidad real 30 días después | Marcadas con menos de 70 % | Días hasta marcar |
|---|---|---|---|---|
| A, medio | Dos días distintos (plan) | 62 % | 64 % | 6 |
| A, medio | Tres aciertos seguidos | 81 % | 17 % | 23 |
| A, medio | Propuesta | **86 %** | **6 %** | 48 |
| B, difícil | Dos días distintos (plan) | 71 % | 38 % | 5 |
| B, difícil | Propuesta | **90 %** | **0 %** | 45 |
| A, difícil | Propuesta | 74 % | 32 % | 62 |

Con la regla del plan, casi dos de cada tres «dominadas» del caso medio no lo estarían un mes después. La propuesta tarda mes y medio, y parte de su ventaja viene de que ese tiempo incluye más práctica. En el caso más difícil todavía se equivoca una de cada tres veces, así que «dominada» nunca saca una ficha del repaso.

**El costo de la pausa.** Con 14 días fuera, vencen entre 7 y 10 de 15 fichas. El recuerdo final fue prácticamente igual al de quien no paró. Lo que se pierde son tres fichas nuevas, no lo aprendido. En los casos fáciles y medios, la mitad de las veces la cola volvió a tres o menos en cinco sesiones o antes. En el caso A difícil no se vació, y por eso existe «Otras tres».

### 3.3 Una ficha, paso a paso

Error estándar, con una pausa después de la segunda respuesta:

| Fecha | Tipo | Resultado | Estado | Vuelve |
|---|---|---|---|---|
| 11 ene | Predecir | Bien | En marcha | 13 ene |
| 13 ene | Calcular | Bien | En marcha | 20 ene |
| 3 feb (tocaba el 20 ene) | Elegir | Bien | Dominada | 4 abr |
| 4 abr | Calcular | Mal | Por afirmar | 6 abr |
| 6 abr | Calcular | Bien | Dominada | 27 abr |

El retraso no castiga. Acertar tras 21 días es mejor prueba que acertar tras siete, y la regla lo reconoce.

### 3.4 Al volver después de dos semanas

Gonzalo estudió hasta el 20 de enero y abre la app el 4 de febrero. Hay cinco fichas vencidas. La portada dice:

> **La media de la muestra**
> Te quedaste en «Probabilidad condicional». Sigue Bayes.
>
> [Seguir estudiando]   [Consultar algo]

Al tocar «Seguir estudiando»:

> **Tres preguntas para retomar**
> Son de fichas que ya viste. Si alguna no sale, vuelve en dos días.

Le tocan, sin mostrar el nombre, Probabilidad condicional (la pide Bayes), Error estándar (la había fallado) e Intervalo de confianza. Las otras dos quedan para la siguiente sesión, sin aviso. Al final:

> Salieron dos de tres. Error estándar vuelve el sábado.
>
> [Ir a Bayes]   [Otras tres]

**No aparece:** «llevas 15 días sin entrar», «5 pendientes», ningún punto rojo ni notificación. Si pasó más de un mes, cambia una sola línea: «Ha pasado un tiempo. Empieza por estas tres y vemos qué sigue firme».

### 3.5 Pantalla «Lo que vas sabiendo»

Se abre a pedido, desde el faro. Tiene tres partes y ningún porcentaje general.

1. **El faro**, con un bloque por ficha. Al tocarlo se abre la ficha.
2. **Qué conviene mirar**, con tres fichas como máximo: primero lo que marcó «Seguro» y falló, luego lo que está por afirmar.
3. **Tu seguridad**, desde que haya diez respuestas en un nivel:

> Dijiste «Seguro» 11 veces y acertaste 8. Con tan pocas respuestas, tu acierto real podría estar entre 43 % y 90 %.

Es un intervalo de Wilson al 95 %. Con 41 de 50 pasa a ser de 69 a 90 %. Gonzalo es su propia muestra, y el dato puede reaparecer como ejemplo en la ficha de intervalos. Las respuestas repetidas de una misma persona no son del todo independientes, así que el intervalo es aproximado, y conviene decirlo ahí.

### 3.6 Cuatro preguntas de repaso con respuesta comprobada

1. **Elegir.** Pasas de 300 a 600 entrevistas en un país de 30 millones. ¿Qué le pasa al margen de error? Baja a la mitad, **baja a cerca de 70 %**, no cambia. (1/√2 = 0.71)
2. **Calcular.** 900 hogares, S = 12, entrevistas a 144. ¿Error estándar? **0.92**. Si responde 1.00, faltó la corrección por población finita. Si responde 0.84, dio la varianza y faltó la raíz.
3. **Calcular.** Tres hogares gastan 4, 7 y 10. ¿Varianza de la muestra? **9**. Si responde 6, dividió entre n.
4. **Predecir.** Antes de sacar 200 muestras en La Ciudad, arrastra dos marcas hasta encerrar el 95 % de los promedios. Se acepta si el ancho queda a 15 % o menos de 3.92 veces el error estándar.

El mensaje debe nombrar el error, como en la 2 y la 3. Los números cambian en cada repaso.

### 3.7 Qué se guarda

```ts
type Intento = {                 // solo se agregan, nunca se editan
  id: string; ficha: string; pregunta: string;
  semilla: number;               // reproduce los mismos números
  fecha: string;                 // con hora y zona; el día se cuenta en hora local
  origen: 'entrada' | 'estudio' | 'repaso';
  tipo: 'calcular' | 'predecir' | 'elegir' | 'explicar';
  respuesta: string; correcta: boolean; ayuda: boolean;
  seguridad: 'adivino' | 'creo' | 'seguro';
  error?: string;                // por ejemplo 'sin-raiz'
  version: number;               // de la pregunta, por si se corrige
};
type Consulta = { ficha: string; fecha: string };
type Respaldo = { formato: 1; creado: string; intentos: Intento[]; consultas: Consulta[]; quieroRecordar: string[] };
```

- **Se calcula y no se guarda:** estado, escalón y próxima fecha.
- **No se registra:** tiempo de respuesta, horas de uso ni días de ausencia. Nada de eso cambia una decisión de la app.
- **Las consultas** permiten una sugerencia: si abrió tres veces la misma ficha en un mes, aparece «Quiero recordarla» más visible. Es una idea mía, sin estudio detrás.
- **Si una pregunta tenía la clave mal,** `version` permite excluir esos intentos. Ya pasó con cinco respuestas del libro.
- **El respaldo** es un archivo legible. Con 400 respuestas al año pesará menos de medio mega.

## 4. Lo que conviene descartar

- **FSRS en la primera versión.** Los datos de 3.7 bastan para probarlo después. Lo reconsideraría con unas 400 respuestas propias; esa cifra es criterio mío.
- **Botones «difícil, bien, fácil» al estilo Anki.** Piden autoevaluarse justo donde uno se equivoca más.
- **Un porcentaje de avance general.** Mezcla fichas breves con capítulos enteros y se siente como deuda.
- **Rachas, puntos y contador de pendientes.**
- **Repaso implícito entre fichas conectadas.** Exige ponerle peso a cada conexión y no tiene evaluación publicada.
- **Bloquear lo nuevo cuando hay muchas vencidas.** En la simulación subía el recuerdo medio, pero dejaba menos fichas aprendidas en total.
- **Notificaciones.** La app es de consulta. Un aviso que se ignora solo agrega ruido.

## 5. Lo que no se pudo comprobar y lo que decide Gonzalo

**No comprobado**

- De Murray y otros leí el resumen y parte de la tesis, no el artículo publicado. De las demás páginas leí el texto extraído, sin figuras ni tablas en imagen.
- La mayoría de los estudios es con escolares o universitarios con nota de por medio. No encontré ninguno con un adulto que estudia solo, sin examen, con una app hecha para él.
- No probé el borrado de Safari en un equipo real, ni si afecta a una app servida desde la propia Mac.
- El plazo de 21 días para «dominada» es una elección razonada, no un valor medido.
- Las pantallas de 3.4 y 3.5 están escritas, no dibujadas ni probadas.

**Decide Gonzalo**

1. **¿Cómo va a abrir la app?** Recomiendo instalada, en el Dock o como app de escritorio igual que las otras. Es la decisión que protege su avance. Afecta también al tema 25.
2. **¿Acepta que «dominada» tarde cerca de mes y medio?** Es más lento de ver, pero significa algo.
3. **¿Quiere decir qué tan seguro está en cada pregunta?** Es un toque más por respuesta. Si le estorba, puede quedar solo en el repaso.

## Archivos

En la carpeta `18-repaso`: `algoritmo.mjs` (la regla), `pruebas.mjs` (casos y respuestas de 3.3 y 3.6), `vuelta.mjs` (el ejemplo de 3.4), `comparar-reglas.mjs` y `dominio-y-pausa.mjs` (la simulación), `fsrs.mjs` (FSRS reescrito, comparado con ts-fsrs en 160 000 pasos sin diferencias en los intervalos). Se ejecutan con Node, sin instalar nada.
