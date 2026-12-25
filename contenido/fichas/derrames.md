---
en: spillovers
simbolos: [SUTVA]
alias: [efectos indirectos, externalidades, contaminación del control, spillover effects, interferencia]
preguntas: ["¿Qué pasa si el grupo de control también se beneficia?"]
respuesta: "Pasa cuando el programa también cambia a quienes no lo recibieron. Entonces el control ya no muestra cómo sería estar sin él."
formula: |
  $$\text{lo que ves}=\n{1}{\text{efecto directo}}-\n{2}{\text{derrame}}$$
  1 arriba | lo que gana quien lo recibe
  2 abajo | lo que también ganó el vecino
  lee | la diferencia que ves es lo que gana quien lo recibe menos lo que también ganó su vecino.
figura: derrames
confunde:
  - [ofrecido, "**\"Si al control también le va mejor, el programa sirve menos.\"** Es falso si mejoró gracias al programa. La diferencia entre los grupos se achica y esconde parte del efecto. En la otra ficha alguien del control consigue el programa. Aquí no lo recibe y aun así le cambia algo."]
---
## La idea
Vacunas a la mitad de un barrio. La otra mitad se enferma menos, porque hay menos contagio. Si comparas las dos mitades, el programa parece chico: el control también mejoró.

Llama $d$ al efecto directo y $q$ al derrame. Con un sorteo dentro del barrio, lo que ves en promedio es
:::anota
$$\bigl[\n{1}{Y(0)+d}\bigr]-\bigl[\n{2}{Y(0)+q}\bigr]=\n{3}{d-q}$$
1 arriba | tú, con el programa
2 abajo | tu vecino, al que también le llegó algo
3 arriba | lo que queda al restar
:::
Si el derrame beneficia al control, subestimas el efecto. Si lo perjudica, lo sobrestimas: un curso que le consigue el puesto a uno quitándoselo a otro aparenta el doble de su efecto.

**Diseños que lo evitan.** Sortea grupos lo bastante separados para que no se influyan, como barrios enteros. O haz dos sorteos: primero en qué barrios hay programa y después qué hogares lo reciben. Así, comparando a los vecinos sin programa con los barrios donde no hubo nada, mides también el derrame.

## Problemas
### Cálculo del derrame
En los pueblos con programa, quienes lo recibieron gastan 26 y sus vecinos, 22. En los pueblos sin programa, el gasto es 20. ¿Cuánto vale el derrame?
:::respuesta 2
Correcto: 22 − 20.
:::
:::si 4
Esa es la diferencia dentro del pueblo. Le falta el derrame.
:::
:::si 6
Ese es el efecto directo completo.
:::
:::pista
¿Quiénes cambiaron sin recibir nada?
:::
:::solución
:::anota
$$\n{1}{22}-\n{2}{20}=2$$
1 arriba | los vecinos, que no recibieron nada
2 abajo | un pueblo donde no hubo nada
:::
El efecto en quienes lo recibieron es $26-20=6$, y comparar dentro del pueblo habría dado solo 4.
:::
### Dirección del sesgo por derrame
Un curso ayuda a conseguir empleo, pero las vacantes de la ciudad son las mismas. Comparas a quienes lo tomaron con quienes no. ¿Qué pasa?
:::opciones
- Exageras el efecto del curso :: Correcto. Parte de lo que ganan unos lo pierden los del control.
- Te quedas corto :: Eso pasa cuando el derrame beneficia al control.
- Aciertas, si hubo sorteo :: El sorteo hace comparables a los grupos. No impide que uno afecte al otro.
:::
:::pista
¿Qué le pasa al control cuando otros ocupan los puestos?
:::
:::solución
El control empeora, y la diferencia crece por los dos lados. El curso puede no crear ningún empleo y aun así aparentar un efecto grande.
:::

## Cuándo no vale
- **Un sorteo por persona no detecta derrames.** Hace falta un grupo lejano que no pudo recibirlos.
- **Separar no siempre alcanza.** La información y los precios llegan más lejos que un contagio.
- **Para medirlo y no solo evitarlo** se hace un [[sorteo-dos-niveles|sorteo en dos niveles]].
- **Si interesa por dónde pasa el efecto,** se mide la red: [[umbral-red]] y [[contagio-parecido]].

## Dónde leerlo
La evaluación de impacto en la práctica, capítulo 9, sobre los efectos de derrame.
