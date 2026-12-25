---
en: evaluability assessment
simbolos: []
alias: [evaluabilidad, análisis de evaluabilidad, evaluability, se puede evaluar, dilución, dilution]
preguntas: ["¿Este programa se puede evaluar?", "¿Qué reviso antes de aceptar una evaluación de impacto?"]
respuesta: "Es la revisión previa que dice si un programa se puede evaluar de manera confiable y si alguien usaría el resultado."
formula: |
  $$\n{1}{\text{cobertura}\times\text{efecto}}\;\ge\;\n{2}{\text{EMD}}$$
  1 arriba | efecto en quien participa, diluido en todo el grupo
  2 abajo | la más chica que el estudio detectaría casi siempre
  lee | la cobertura por el efecto en quien participa tiene que ser igual o mayor que el efecto mínimo detectable.
figura: evaluabilidad
confunde:
  - [emd, "**\"Si hay presupuesto, se puede evaluar.\"** Es falso. Puede faltar un grupo de comparación, o el programa puede llegar a tan poca gente que su efecto no se note en el promedio. El efecto mínimo detectable es una parte de esta revisión."]
---
## La idea
Antes de aceptar una evaluación de impacto conviene dedicar unos días a revisar si es posible. Se miran tres cosas.

**1. El programa.** ¿Está claro qué hace y qué espera cambiar? ¿Los pasos de su [[teoria-cambio|teoría del cambio]] son creíbles? ¿Se está ejecutando de verdad?

**2. Los datos.** ¿Hay [[linea-base|línea de base]] o registros de antes? ¿Existe un grupo que se pueda comparar? ¿Se sabe quién recibió qué, y cuándo?

**3. El uso.** ¿Quién va a decidir algo con el resultado? ¿Llegará antes de esa decisión? ¿Se aceptaría un resultado nulo?

Si falla la primera, se ajusta el programa. Si falla la segunda, se cambia el método o se espera a la siguiente etapa. Si falla la tercera, tal vez no conviene evaluar.

**Un cálculo que evita estudios inútiles.** Si se compara a todos los que podían entrar, y solo participa una parte, el efecto se reparte entre todos. Ese promedio tiene que alcanzar el [[emd|efecto mínimo detectable]] del estudio.

## Un ejemplo resuelto
Un programa de riego llega al 30 % de los agricultores de los valles elegidos. A quien participa le sube el ingreso 10 %. La encuesta prevista detecta diferencias de 5 % o más.
:::anota
$$\n{1}{0.30}\cdot\n{2}{10}=\n{3}{3}<\n{4}{5}$$
1 arriba | la parte que participa
2 abajo | el efecto en ella
3 arriba | lo que queda en el promedio del valle
4 abajo | lo que la encuesta puede ver
:::
Así no se puede evaluar: lo más probable es un resultado no significativo aunque el programa funcione. Hay tres salidas:
- **Más muestra.** Hacen falta $(5/3)^2\approx2.8$ veces más encuestas.
- **Más cobertura.** Con 50 % de participación, el promedio subiría a 5.
- **Otra población.** Encuestar solo a quienes se inscribirían, en los dos grupos, si se puede saber antes del sorteo.

## Problemas
### Diferencia esperada en el promedio
Un programa de empleo sube 12 puntos la contratación de quienes participan. En los barrios con programa participa el 25 % de los jóvenes. Si se compara a todos los jóvenes de los barrios con y sin programa, ¿qué diferencia de puntos se espera?
:::respuesta 3 puntos
Correcto.
:::
:::si 12
Ese es el efecto en quien participa. Los demás jóvenes del barrio no cambian y también están en el promedio.
:::
:::si 48
Dividiste. Eso se hace al revés, para pasar del promedio al efecto en quien participa.
:::
:::pista
De cada 100 jóvenes, 25 suben 12 puntos y 75 no cambian.
:::
:::solución
$0.25\cdot12=3$ puntos, si el programa no cambia nada en quienes no participan.
:::
### Aumento de muestra necesario
Ese estudio detecta diferencias de 6 puntos o más. ¿Por cuánto hay que multiplicar la muestra para detectar 3?
:::respuesta 4
Correcto. Para ver la mitad hace falta el cuádruple.
:::
:::si 2 raiz-del-tamano
El error estándar baja con la raíz de la muestra. Para bajarlo a la mitad hace falta más que el doble.
:::
:::pista
El efecto mínimo detectable se divide entre la raíz del tamaño.
:::
:::solución
$(6/3)^2=4$.
:::
### Decisión ya tomada
Un ministerio pide una evaluación de impacto de un programa que se extenderá a todo el país en enero, cualquiera sea el resultado. Los datos existen y hay grupo de comparación. ¿Qué conviene proponer?
:::opciones
- Evaluar lo que todavía se decide, como la modalidad :: Correcto. Al extenderlo se pueden comparar dos versiones, y ese resultado sí se usaría.
- La evaluación de impacto, porque es posible hacerla :: Es posible, y nadie la usaría para decidir. El dinero sirve más en otra pregunta.
- Nada, porque ya se decidió :: Quedan decisiones abiertas: cuánto dura, quién lo da, cómo se elige a la gente.
:::
:::pista
¿Qué queda por decidir?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cuenta de la cobertura supone que no hay [[derrames|derrames]].** Si los vecinos también ganan algo, el promedio sube más.
- **Un puntaje de evaluabilidad no decide solo.** Dice qué tan difícil será. Una evaluación difícil puede valer la pena si la decisión es grande.
- **La revisión no es la evaluación.** Si empieza a diseñar la muestra y los cuestionarios, se le va el tiempo que debía ahorrar.
- **Que se pueda evaluar no quiere decir que convenga.** Si ningún resultado cambiaría la decisión, el estudio no vale lo que cuesta: ve [[valor-informacion|valor de una evaluación]].
- **Que se pueda evaluar no dice si el programa tiene sentido.** Eso lo revisa la [[evaluacion-diseno|evaluación de diseño]].

## Para el informe
:::anota
"Con la cobertura actual, el efecto esperado en el promedio es de {1:3 %, menor que el 5 % que la encuesta puede detectar}. Se recomienda {2:evaluar cuando la participación llegue al 50 %}."
1 arriba | por qué no se puede ahora
2 abajo | qué tendría que cambiar
:::

## Dónde leerlo
- Davies, <a href="https://www.gov.uk/government/publications/planning-evaluability-assessments" target="_blank" rel="noreferrer">Planning Evaluability Assessments</a>, 2013, revisa la literatura y trae una lista de preguntas. En inglés.
- La evaluación de impacto en la práctica, capítulo 1, sobre cuándo conviene evaluar.
