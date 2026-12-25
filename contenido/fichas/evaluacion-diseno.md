---
en: design evaluation, ex-ante evaluation
simbolos: []
alias: [evaluación de diseño, evaluación ex ante, coherencia interna, coherencia externa, pertinencia, revisar el diseño de un programa, design evaluation]
preguntas: ["El programa todavía no empieza, ¿qué se puede evaluar?", "¿Este programa tiene sentido en el papel?"]
respuesta: "Se revisa si el problema existe, si las actividades pueden resolverlo y de qué supuestos depende. Se hace antes de gastar, o cuando un programa no logra lo que promete."
formula: |
  $$\text{riesgo}=\n{1}{(1-p)}\cdot\n{2}{\text{importancia}}$$
  1 arriba | probabilidad de que el supuesto falle
  2 abajo | cuánto se pierde si falla
  lee | el riesgo de un supuesto es la probabilidad de que falle por lo que importa.
figura: evaluacion-diseno
confunde:
  - [teoria-cambio, "Esa enseña a escribir la cadena de pasos. Esta la recibe escrita y la pone a prueba."]
  - [evaluabilidad, "**\"Si el diseño es bueno, se puede evaluar.\"** Es falso. Un buen programa puede no tener datos ni grupo de comparación. La otra ficha pregunta si se puede medir. Esta, si tiene sentido."]
---
## La idea
Una región quiere dar tabletas a 50 000 escolares para que lean mejor. Antes de comprarlas, alguien pregunta si hay electricidad en las escuelas y si leen mal por falta de libros o por otra cosa. Eso es evaluar el diseño. **Cuesta unas semanas y puede evitar el gasto completo.**

Se revisan seis preguntas:

| Se revisa | Pregunta | Señal de problema |
|:--|:--|:--|
| El problema | ¿Está medido y se sabe a quién afecta? | El diagnóstico dice "falta de tabletas" |
| Las opciones | ¿Se compararon otras maneras de resolverlo? | Solo se describe una |
| La lógica | ¿Cada actividad lleva a un resultado? | Un objetivo sin ninguna actividad, o al revés |
| Los supuestos | ¿Qué tiene que ser cierto afuera? | Están escritos y nadie los comprobó |
| A quién llega | ¿Los elegidos son quienes tienen el problema? | Se elige por facilidad |
| Lo que ya existe | ¿Duplica o contradice a otro programa? | Dos ministerios dan lo mismo |

**De dónde sale la evidencia.** De los documentos, de datos ya publicados, de estudios de programas parecidos y de unas pocas visitas y entrevistas. No hace falta una encuesta nueva.

**Qué supuesto se comprueba primero.** El que más puede fallar y más daño haría. A cada uno se le ponen dos números del 0 al 1, y se multiplican. Son juicios, así que se anota quién los puso y por qué.

## Un ejemplo resuelto
Las tabletas dependen de tres supuestos. Los números los acordó el equipo después de tres visitas. Cifras inventadas.

| Supuesto | Probabilidad de que se cumpla | Importancia | Riesgo |
|:--|--:|--:|--:|
| Hay electricidad en la escuela | 0.6 | 1.0 | 0.40 |
| El docente las usa en clase | 0.5 | 0.9 | 0.45 |
| No se pierden ni se rompen | 0.8 | 0.5 | 0.10 |

:::anota
$$(1-\n{1}{0.5})\cdot\n{2}{0.9}=0.45$$
1 arriba | la mitad de los docentes las usaría
2 abajo | sin uso, casi todo se pierde
:::
Se empieza por el uso en clase. Bastan diez escuelas que ya tengan tabletas: si están guardadas en un armario, el diseño necesita otra pieza antes que más equipos.

Si los tres hacen falta y no dependen entre sí, el programa llega entero en $0.6\cdot0.5\cdot0.8=0.24$, una de cada cuatro escuelas.

## Problemas
### Riesgo de un supuesto
Un programa de becas supone que las familias se enteran a tiempo. El equipo cree que eso pasa con probabilidad 0.7, y le pone una importancia de 0.8. ¿Cuánto vale el riesgo?
:::respuesta 0.24
Correcto.
:::
:::si 0.56
Multiplicaste la probabilidad de que se cumpla. El riesgo usa la de que falle, 0.3.
:::
:::si 0.3
Esa es la probabilidad de que falle. Falta la importancia.
:::
:::pista
¿Qué probabilidad hay de que no se enteren?
:::
:::solución
$(1-0.7)\cdot0.8=0.24$.
:::
### Una actividad suelta
Un programa contra la anemia reparte hierro, capacita madres y organiza un festival de danza. Los objetivos hablan de hierro y alimentación. ¿Qué anota la evaluación?
:::opciones
- Que el festival no lleva a ningún objetivo, y pide explicar para qué está :: Correcto. Puede servir para convocar a las madres. Si es así, se escribe. Si no, se quita.
- Que el festival sobra y hay que eliminarlo :: Todavía no se sabe. Primero se pregunta qué función cumple.
- Nada, porque el festival gusta :: Gustar no lo une con la anemia.
:::
:::pista
¿A qué objetivo lleva esa actividad?
:::
:::solución
La primera.
:::
### El problema mal escrito
El documento dice: "El problema es que no existe un centro de innovación". ¿Qué se responde?
:::opciones
- Que eso ya es una solución, y falta decir qué le pasa a quién :: Correcto. Escrito así, la única salida posible es construir el centro.
- Que falta el presupuesto del centro :: Se estaría evaluando la solución sin saber qué resuelve.
- Que está bien, si hay demanda de innovación :: Nadie midió esa demanda ni quién la tiene.
:::
:::pista
¿A quién le pasa algo malo hoy?
:::
:::solución
La primera. Se rehace con un [[arbol-problemas|árbol de problemas]].
:::

## Cuándo no vale
- **No dice si funciona.** Un diseño ordenado puede fracasar. Solo dice si hay razones para esperar que funcione.
- **Los números del riesgo son opiniones.** Sirven para ordenar los supuestos, no para calcular pérdidas.
- **Hecha por quien diseñó el programa** suele encontrar que todo está bien.

## Para el informe
:::anota
"El problema está documentado. {1:Dos de los tres supuestos principales no se han comprobado}. El más riesgoso es que los docentes usen las tabletas. {2:Recomendamos visitar diez escuelas que ya las tienen} {3:antes de la compra}."
1 arriba | el hallazgo, contado
2 abajo | una comprobación barata y concreta
3 abajo | el momento en que todavía sirve
:::

## Dónde leerlo
- Instituto para la Evaluación de Políticas Públicas, España, 2020, <a href="https://digital.gob.es/content/dam/sgad/sefp/portalsefp/evaluacion-politicas-publicas/Guias-evaluacion/Guia_de_Evaluacion_de_Diseno.pdf" target="_blank" rel="noreferrer">Guía de evaluación de diseño</a>. Trae las preguntas y la matriz.
