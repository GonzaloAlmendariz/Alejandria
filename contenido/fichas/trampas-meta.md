---
en: gaming, perverse incentives, Goodhart's law
alias: [ley de Goodhart, ley de Campbell, premiar una meta, pago por resultados, incentivos perversos, trampas con indicadores, manipulación de indicadores, gaming, bono por resultados]
preguntas: ["¿Qué pasa si el bono depende del indicador?", "¿Cómo noto que están acomodando los números?"]
respuesta: "Cuando un premio depende de un número, la gente trabaja para el número. Puede mejorar el servicio, descuidar lo que no se mide o cambiar cómo se anota."
figura: trampas-meta
confunde:
  - [resultado-sustituto, "Allí el indicador deja de servir porque el programa llega al final por otro camino. Aquí deja de servir porque alguien gana si sube."]
  - [inventadas, "**\"Si los registros son verdaderos, no hay trampa.\"** Es falso. Se puede cumplir una meta sin mentir: atendiendo primero a los casos fáciles o dejando de contar a los difíciles."]
---
## La idea
A un servicio de ambulancias se le pide llegar en 8 minutos en el 75 % de las emergencias graves. Hay tres maneras de lograrlo:

1. **Llegar antes.** Más ambulancias, mejor ubicadas.
1. **Mover el esfuerzo.** Se concentran en la ciudad, donde es fácil cumplir, y la zona rural espera más. O se descuida todo lo que no tiene meta.
1. **Mover el número.** Se clasifica como menos grave la llamada que no se alcanzará, o se corrige la hora.

Visto desde el tablero, las tres se ven igual: 75 %.

**Pasó de verdad.** En Inglaterra, entre 2000 y 2005, se publicaron las metas de cada servicio con premios y castigos. Muchas cosas mejoraron. También se encontró que un tercio de los servicios de ambulancia había corregido tiempos para que quedaran por debajo de 8 minutos. Y en urgencias, los hospitales informaron que el 96 % de los pacientes esperó menos de cuatro horas, mientras una encuesta independiente a pacientes daba 77 %.

**Cómo se nota:**

- **Un amontonamiento justo del lado bueno** de la meta y un hueco del otro lado. Es la misma idea que la [[acumulacion|acumulación en un corte]].
- **Cambia el total** entre el que se divide: de pronto hay menos casos graves.
- **Otra fuente dice otra cosa.** Una encuesta a usuarios, un registro distinto, una visita.
- **Lo que no tiene meta empeora** al mismo tiempo.

## Un ejemplo resuelto
En un mes hubo 100 emergencias graves. En 60 se llegó a tiempo: 60 %. El mes siguiente llegan igual de rápido, pero 20 de las que llegaron tarde se anotan como "no graves".
:::anota
$$\frac{60}{\n{1}{100-20}}=\n{2}{75\,\%}$$
1 abajo | ya no se cuentan veinte tardías
2 arriba | se cumple la meta y nadie llegó antes
:::

**Qué hacer al diseñar el indicador:**

1. **Seguir a la vez el total.** Cuántos casos se clasifican como graves, mes a mes.
1. **Poner al lado un indicador que se dañaría** con la trampa: el tiempo de los que esperan más, o el de la zona rural.
1. **Comprobar una muestra** de registros, sin avisar cuáles. Ve [[verificar-registros|verificación de registros]].
1. **No atar mucho dinero a un solo número.**

## Problemas
### Menos casos difíciles
Un colegio recibe un bono si aprueba el 80 % de sus alumnos en un examen. Tiene 100 alumnos y aprueban 72. El año siguiente aprueban otra vez 72, pero 10 de los que iban a desaprobar "faltaron" ese día. ¿Qué proporción de aprobados informa?
:::respuesta 0.8
Correcto. Cobra el bono sin que nadie aprenda más.
:::
:::si 0.72
Es la proporción sobre todos los alumnos, que es la que no cambió.
:::
:::si 0.82
Sumaste los diez ausentes a los aprobados. Lo que cambia es el total.
:::
:::pista
¿Entre cuántos se divide ahora?
:::
:::solución
$72/90=0.8$. Por eso se informa también cuántos rindieron.
:::
### La mejor señal
Un programa paga a cada centro según el tiempo de espera que él mismo informa. ¿Qué dato te ayudaría más a saber si los tiempos son verdaderos?
:::opciones
- Una encuesta breve a usuarios sobre cuánto esperaron :: Correcto. Viene de alguien que no gana ni pierde con el resultado.
- El promedio de los tiempos informados :: Es el mismo dato, resumido.
- Una declaración firmada del centro :: Tiene su lugar, pero la da quien cobra.
:::
:::pista
¿Quién gana con ese número?
:::
:::solución
La primera.
:::
### Un hueco en el gráfico
La meta es atender antes de 30 minutos. El gráfico de tiempos informados tiene muchísimos casos en 28 y 29, y casi ninguno en 31 y 32. ¿Qué concluyes?
:::opciones
- Que hay que revisar cómo se anota, y también si se apura a los que están por pasarse :: Correcto. Las dos cosas dejan ese dibujo. La primera es un dato falso; la segunda es verdadera y puede dañar a otros.
- Que el personal miente :: Es una posibilidad. Con solo el gráfico no se distingue.
- Que el servicio es muy puntual :: Entonces también habría pocos casos en 28 y 29, y muchos antes.
:::
:::pista
¿Cómo se vería el gráfico si a nadie le importaran los 30 minutos?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No todo aumento es trampa.** En Inglaterra, varias esperas bajaron de verdad. Se comprueba antes de acusar.
- **Quitar todas las metas tampoco es la salida.** Sin ninguna, nadie sabe qué importa.
- **Agregar indicadores para cerrar cada hueco** termina en un sistema que nadie puede leer.
- **Si de la meta depende un contrato,** cuenta también el error de la medición: ve [[pago-resultados|pago por resultados]].

## Para el informe
:::anota
"El centro informa 91 % de atenciones a tiempo. {1:Entre los usuarios encuestados fue 74 %}. {2:Desde que se paga el bono, los casos clasificados como urgentes bajaron a la mitad}. Recomendamos {3:informar siempre los dos datos juntos}."
1 arriba | otra fuente
2 abajo | el total que cambió
3 abajo | un cambio de diseño, no una acusación
:::

## Dónde leerlo
- Bevan y Hood, 2006, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC1370980" target="_blank" rel="noreferrer">Have targets improved performance in the English NHS?</a>, abierto y en inglés. De ahí salen las cifras de urgencias.
- Bevan y Hamblin, 2009, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2667302" target="_blank" rel="noreferrer">Hitting and missing targets by ambulance services</a>, abierto y en inglés. Compara cuatro países con la misma meta. Se leyó casi completo.
