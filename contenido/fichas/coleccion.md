---
en: coupon collector's problem
simbolos: []
alias: [problema del coleccionista, coupon collector, completar la colección, cubrir todas las categorías, cuántas entrevistas para oír todos los temas]
preguntas: ["¿Cuántas entrevistas al azar hacen falta para tener al menos una de cada provincia?", "¿Con doce entrevistas ya escuché todos los temas?"]
respuesta: "Reunir uno de cada tipo al azar toma mucho más que el número de tipos, porque los últimos cuestan caro. Un tipo poco común decide el total."
formula: |
  $$6\Bigl(\n{1}{1}+\tfrac12+\tfrac13+\tfrac14+\tfrac15+\n{2}{\tfrac16}\Bigr)=14.7$$
  1 arriba | la última que falta: seis intentos
  2 abajo | la primera: un intento
  lee | seis por la suma de uno, un medio, un tercio, hasta un sexto: catorce punto siete.
figura: coleccion
confunde:
  - [intentos, "Es la espera de una sola cosa. Aquí se encadenan varias esperas, cada una más larga."]
  - [estratos, "Con cuotas o estratos se asegura una de cada tipo desde el diseño. Esto es lo que cuesta dejarlo al azar."]
---
## La idea
Un álbum de 6 figuras, todas igual de comunes. La primera siempre es nueva. Con cinco en el álbum, solo una de cada seis sirve: la última cuesta 6 sobres en promedio.

**Se suman las esperas:** $\frac66+\frac65+\frac64+\frac63+\frac62+\frac61=14.7$ sobres. Casi la mitad se va en las dos últimas.

**En una encuesta es lo mismo.** Con 12 provincias de igual población y entrevistas al azar en toda la región, hacen falta 37 en promedio para tener al menos una en cada una. Y esas 37 no se reparten 3 por provincia.

**Si los tipos no son igual de comunes, manda el menos común.** Si una provincia tiene el 1 % de la gente, solo por ella se esperan 100 entrevistas.

**Para una investigación con entrevistas abiertas** la pregunta es otra: qué probabilidad hay de haber oído un tema. Si lo menciona una parte $p$ de la gente, en $n$ entrevistas es $1-(1-p)^n$.

## Un ejemplo resuelto
Doce entrevistas en profundidad. ¿Qué temas ya aparecieron? Se supone una selección al azar, con datos inventados:

| Lo menciona | Probabilidad de oírlo |
|--:|--:|
| 50 % | 99.98 % |
| 25 % | 97 % |
| 10 % | 72 % |
| 5 % | 46 % |

:::anota
$$1-\n{1}{0.90^{12}}=72\,\%$$
1 abajo | que ninguna de las doce lo mencione
:::

**"En las últimas tres entrevistas no salió nada nuevo"** se cumple con los temas comunes. Un problema que vive 1 de cada 20 personas falta en más de la mitad de los estudios de ese tamaño.

## Problemas
### Cuatro turnos
Las visitas caen al azar en cuatro turnos igual de probables. ¿Cuántas hacen falta, en promedio, para haber visto los cuatro?
:::respuesta 8.33 0.02
Correcto. Más del doble que los turnos.
:::
:::si 4
Eso pide no repetir nunca.
:::
:::si 16
La espera de cada turno no es 4. El primero siempre es nuevo.
:::
:::pista
$4(1+\frac12+\frac13+\frac14)$.
:::
:::solución
$4+2+1.33+1=8.33$.
:::
### Un tema de una de cada cinco personas
El 20 % de los usuarios sufrió maltrato en la atención. Se entrevista a 10 al azar. ¿Qué probabilidad hay de que al menos uno lo cuente?
:::respuesta 89.3 0.2 %
Correcto, si quien lo vivió lo cuenta.
:::
:::si 10.7
Esa es la de que no salga nunca.
:::
:::si 20
Esa es la de una sola entrevista.
:::
:::pista
$1-0.8^{10}$.
:::
:::solución
$1-0.107=0.893$. Lo delicado se calla, así que la probabilidad real es menor.
:::
### Los que faltan
Tras 60 entrevistas al azar falta una de las 20 comunidades. El equipo dice "con unas pocas más sale". ¿Cuántas más se esperan si todas son iguales?
:::opciones
- 20 :: Correcto. Solo una de cada veinte entrevistas cae ahí.
- 3, que es lo que toca por comunidad :: Ese es el promedio de las que ya salieron, y no apura a la que falta.
- 1 o 2 :: Haría falta que las siguientes supieran cuál falta.
:::
:::pista
¿Qué probabilidad tiene cada entrevista de caer en la que falta?
:::
:::solución
Uno entre 1/20. Es más barato ir directo a esa comunidad, y ponerle el peso que le toca.
:::

## Cuándo no vale
- **Si se elige a propósito,** como en una muestra variada, se llega mucho antes. Ya no se puede hablar de probabilidades.
- **No dice cuántas entrevistas bastan para entender** un tema, solo para oírlo una vez.
- **Un promedio no es una garantía.** Con 6 figuras, una de cada diez veces hacen falta 23 sobres o más.

## En R
```r
colec <- function(n) n * sum(1 / 1:n)
colec(6); colec(12); colec(4)                    # 14.7, 37.2 y 8.33
round(100 * (1 - (1 - c(0.5, 0.25, 0.1, 0.05))^12), 2)   # 99.98 96.83 71.76 45.96
```

## Para el informe
"Con 12 entrevistas, un tema que afecta a 1 de cada 10 personas tenía 72 % de probabilidad de aparecer. Que no aparezca no descarta que exista."

## Dónde leerlo
<a href="https://en.wikipedia.org/wiki/Coupon_collector%27s_problem" target="_blank" rel="noreferrer">Wikipedia</a> da la cuenta, su variación y qué cambia cuando unas piezas son más raras que otras. En inglés.
