---
en: screening for a rare population
simbolos: []
alias: [búsqueda de un grupo poco frecuente, filtro en campo, encuesta con filtro, screening a rare population, cuántos hogares tocar, población rara, cribado de hogares, sobremuestra de un grupo]
preguntas: ["¿Cuántas puertas toco para hallar 400 casos?", "¿Dónde busco a un grupo pequeño?"]
respuesta: "Para entrevistar a un grupo pequeño hay que preguntar en muchas casas si vive alguien así. Ese filtro suele costar más que las entrevistas."
formula: |
  $$\text{hogares}=\frac{\n{1}{n}}{\n{2}{p}\cdot\n{3}{r}}$$
  1 arriba | entrevistas que se quieren
  2 abajo | parte de hogares con alguien del grupo
  3 arriba | parte que contesta
  lee | las entrevistas que se buscan, divididas entre la parte que cumple y la parte que contesta.
figura: busqueda-grupo
confunde:
  - [tamano-campo, "**\"Si el grupo es el 5 %, con 5 % más de visitas alcanza.\"** Es falso. Hacen falta 20 veces más hogares. En la otra ficha se agrega por ausentes y rechazos. Aquí, además, casi todos los que abren la puerta no son del grupo."]
---
## La idea
Te piden 400 entrevistas a hogares con un niño con discapacidad. No hay una lista. Son 8 de cada 100 hogares. Hay que tocar puertas y preguntar.

**El filtro es una encuesta corta que se hace a todos.** Su costo depende de lo raro que es el grupo. Si es la mitad de la gente, casi no se nota. Si es el 2 %, por cada entrevista hay 49 puertas que no sirven.

**Buscar más donde hay más.** Si en unos barrios el grupo es el 20 % y en otros el 2 %, se toca más en los primeros. Una regla útil, si filtrar cuesta lo mismo que entrevistar: la intensidad va con la **raíz** de esas partes. Con 20 % y 2 % son $\sqrt{10}=3.2$ veces más puertas, y no 10.

**Ayuda solo si se cumplen dos cosas:** que en esos barrios el grupo sea mucho más frecuente, y que ahí viva una buena parte de él. Si solo el 10 % del grupo vive en ellos, los demás quedan mal medidos.

**El error más caro es que alguien del grupo diga que no.** A quien dice que sí por error se lo descubre en la entrevista. A quien dice que no, nunca.

## Un ejemplo resuelto
Son datos inventados. Se quieren 400 entrevistas. El grupo está en el 8 % de los hogares y contesta el 75 %:

:::anota
$$\frac{400}{\n{1}{0.08}\cdot\n{2}{0.75}}=6667$$
1 abajo | uno de cada doce o trece
2 arriba | los que contestan
:::
**Hay que tocar 6667 puertas para 400 entrevistas.**

**El costo.** Cada puerta cuesta 6 soles y cada entrevista, 40. El filtro cuesta $6667\cdot6=40\,000$ y las entrevistas, $16\,000$. **Siete de cada diez soles se van en buscar.**

**Qué se puede hacer:**
- Aprovechar otra encuesta que ya toca puertas, y pagarle una pregunta.
- Preguntar por el vecino: ve [[multiplicidad|muestra por parientes]].
- Usar una lista parcial, como la de un programa, y completarla con búsqueda.

## Problemas
### Hogares por visitar
Se necesitan 300 entrevistas. El grupo está en el 5 % de los hogares y contesta el 60 %. ¿Cuántos hogares hay que visitar?
:::respuesta 10000
Correcto.
:::
:::si 6000
Olvidaste a los que no contestan.
:::
:::si 500
Olvidaste que el grupo es pequeño. Solo contaste a los que no contestan.
:::
:::pista
De cada 100 hogares salen $100\cdot0.05\cdot0.60=3$ entrevistas.
:::
:::solución
$$\frac{300}{0.05\cdot0.60}=10\,000$$
:::
### Intensidad en dos zonas
En la zona A el grupo es el 36 % de los hogares y en la B, el 4 %. Filtrar cuesta lo mismo que entrevistar. ¿Cuántas veces más conviene tocar en A que en B?
:::respuesta 3
Correcto.
:::
:::si 9
Esa es la razón de las dos partes. Falta sacar la raíz.
:::
:::pista
$0.36/0.04=9$.
:::
:::solución
$$\sqrt{\frac{0.36}{0.04}}=3$$
Cada entrevista de B lleva un peso tres veces mayor.
:::
### Pregunta del filtro
¿Cuál reduce más el riesgo de perder casos?
:::opciones
- Preguntar por todos los miembros y sus edades, y ahí ver quién cumple :: Correcto. La familia no sabe a quién se busca, así que no puede acortar la visita diciendo que no.
- "¿Vive aquí alguien con discapacidad? Solo entrevistamos a esas familias" :: Decir que no termina la visita. Se pierden casos.
- Preguntarle al vecino si ahí vive alguien así :: El vecino puede no saberlo, y no le toca contarlo.
:::
:::pista
¿Qué respuesta termina más rápido la visita?
:::
:::solución
La primera. Después se comparan los casos hallados con lo esperado, por encuestador.
:::

## Cuándo no vale
- **No se sabe qué parte es el grupo.** Un error ahí cambia todo el presupuesto: con 4 % en lugar de 8 %, son el doble de puertas. Se hace un piloto.
- **El grupo se esconde.** Quien teme decirlo no lo dirá en la puerta. Ve [[referidos|muestreo por referidos]] o [[red-contactos|tamaño por conocidos]].
- **La información por zona es vieja.** Si la gente se mudó desde el censo, la ventaja es menor que la calculada.
- **Todos los pesos se olvidan.** Quien vive donde se tocó más pesa menos. Sin eso, el resultado es el de los barrios con más casos.

## En R
```r
hogares <- function(n, p, r) n / (p * r)
h <- hogares(400, .08, .75)
round(c(h, filtro = 6 * h, entrevistas = 40 * 400, parte = 100 * 6 * h / (6 * h + 16000)))    # 6667 40000 16000 71
c(hogares(300, .05, .60), sqrt(.36 / .04))                # 10000 3
```

## Para el informe
:::anota
"Se visitaron {1:6667 hogares para completar 400 entrevistas}. En los barrios con más casos se visitó {2:el triple de hogares, y los pesos lo corrigen}. {3:El 8.1 % de los hogares filtrados cumplía la condición, frente a 8.4 % en el censo}."
1 arriba | el esfuerzo de búsqueda
2 abajo | el diseño
3 abajo | señal de que el filtro no perdió casos
:::

## Dónde leerlo
- @lohr(14.1), sobre poblaciones raras.
- <a href="https://deepblue.lib.umich.edu/bitstream/handle/2027.42/147111/rssa00397.pdf;sequence=1" target="_blank" rel="noreferrer">Kalton y Anderson (1986)</a>, abierto y en inglés. Cuándo conviene buscar más en unas zonas, y los errores del filtro.
