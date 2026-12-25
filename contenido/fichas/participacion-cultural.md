---
en: cultural participation, attendance rate, barriers to attendance
simbolos: []
alias: [participación cultural, consumo cultural, asistencia a museos, ir al cine, barreras de asistencia, acceso a la cultura, cultural participation]
preguntas: ["¿Cuánta gente va a museos?", "¿Puedo sumar los que van al museo y los que van a ruinas?"]
respuesta: "Es la parte de la población que hizo al menos una actividad cultural en un periodo. Los porcentajes de cada actividad no se suman, porque una persona puede hacer varias."
formula: |
  $$k=\frac{\n{1}{\sum p}}{\n{2}{u}}$$
  1 arriba | suma de los porcentajes de cada actividad
  2 abajo | porcentaje que hizo al menos una
  lee | las actividades por participante son la suma de los porcentajes entre los que hicieron alguna.
figura: participacion-cultural
confunde:
  - [habito-lectura, "**\"8.3 % fue a un sitio arqueológico, 8.2 % a uno histórico y 7.8 % a un museo: el 24.3 % fue a alguno.\"** Es falso: fue el 14.9 %, porque muchos hicieron dos o tres. En la otra ficha se une cuántos participan con cuánto. Aquí, con cuántas cosas distintas."]
---
## La idea
"¿Asistió en los últimos doce meses a...?" y una lista. De ahí salen varias cifras, y es fácil confundirlas:

- **De cada actividad:** qué parte fue a un museo.
- **Al menos una:** qué parte hizo algo de la lista.
- **Actividades por participante:** cuántas distintas hizo cada quien.

**Al menos una siempre está entre dos límites:** no es menor que la actividad más popular ni mayor que la suma. Si está cerca del primero, van siempre los mismos. Si está cerca de la suma, cada actividad tiene su público.

**La lista manda.** Con "festival local o tradicional" la participación en el Perú se multiplica. Con solo ópera y ballet casi desaparecería. Una lista hecha desde la capital puede decir que en un pueblo no hay cultura, y lo que falta es la pregunta.

**La razón más común no siempre es la verdadera.** La más repetida suele ser "falta de tiempo", que es una respuesta fácil. Se pregunta también si hay un lugar cerca, cuánto cuesta llegar, si tienen con quién ir y si sienten que es para ellos.

## Un ejemplo resuelto
Según el INEI, en 2023 visitó algún bien del patrimonio el 14.9 % de las personas de 14 años a más. Por tipo: sitio arqueológico, 8.3 %. Sitio histórico, 8.2 %. Museo, 7.8 %.

:::anota
$$\frac{\n{1}{8.3+8.2+7.8}}{\n{2}{14.9}}=1.63$$
1 arriba | 24.3, la suma
2 abajo | visitó al menos uno
:::
**Cada visitante hizo 1.6 tipos de visita.** Los límites eran 8.3 y 24.3, y 14.9 queda en el medio: hay público compartido y también propio.

**La lista cambia la imagen del país.** Ese año, el 37.2 % fue a un festival local o tradicional y el 4.2 % a una biblioteca.

## Problemas
### Actividades por participante
En una ciudad, el 30 % fue al cine, el 12 % a un concierto y el 6 % a un museo. El 32 % hizo al menos una. ¿Cuántas actividades distintas hizo cada participante, en promedio?
:::respuesta 1.5
Correcto.
:::
:::si 48
Esa es la suma de los porcentajes.
:::
:::si 0.67
Dividiste al revés. Cada participante hizo al menos una.
:::
:::pista
$(30+12+6)/32$.
:::
:::solución
$$\frac{48}{32}=1.5$$
:::
### Fueron a los dos
El 20 % fue a un museo, el 25 % a un sitio arqueológico y el 35 %, al menos a uno. ¿Qué porcentaje fue a los dos?
:::respuesta 10
Correcto.
:::
:::si 45
Esa es la suma. Los que fueron a los dos están contados dos veces.
:::
:::si 5
Eso separa 25 de 20, y no dice cuántos hicieron las dos cosas.
:::
:::pista
$20+25-35$.
:::
:::solución
$$20+25-35=10$$
:::
### Entrada gratis
El 43 % dice que no va al museo por falta de tiempo y el 19 %, por dinero. El museo quiere poner entrada gratis los lunes. ¿Qué se mira antes?
:::opciones
- Quiénes son el 19 % y si pueden ir un lunes :: Correcto. Si trabajan ese día, la gratuidad la usarán quienes ya iban.
- Nada: es gratis y ayudará a todos :: Puede costar ingresos sin traer a nadie nuevo.
- Se descarta, porque la mayoría habla de tiempo :: "Falta de tiempo" es la respuesta más cómoda. El precio puede pesar más de lo que se dice.
:::
:::pista
¿Quién puede ir un lunes?
:::
:::solución
La primera. Se puede probar unos meses preguntando a la entrada si es la primera visita.
:::

## Cuándo no vale
- **Comparar encuestas con listas distintas.** Con más opciones, más gente hizo "al menos una".
- **Hablar de frecuencia.** Quien fue una vez y quien fue veinte cuentan igual.
- **Confundir con registros.** Las entradas vendidas cuentan visitas, y también a turistas de otros países.

## En R
```r
p <- c(arqueologico = 8.3, historico = 8.2, museo = 7.8); u <- 14.9
c(min = max(p), max = sum(p), por_persona = round(sum(p) / u, 2))     # 8.30 24.30 1.63
20 + 25 - 35                                                          # 10
```

## Para el informe
:::anota
"{1:El 14.9 % visitó al menos un bien del patrimonio en doce meses}. {2:Por tipo, los porcentajes suman más porque una persona puede visitar varios}. {3:La lista de actividades está en el anexo}."
1 arriba | la cifra que resume
2 abajo | se avisa antes de que alguien sume
3 abajo | de ella depende todo
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1969/cap14.pdf" target="_blank" rel="noreferrer">INEI, acceso a bienes y servicios culturales</a>, abierto. Visitas al patrimonio, cine, festivales y bibliotecas, por región natural.
