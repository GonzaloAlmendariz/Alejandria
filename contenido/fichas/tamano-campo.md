---
en: field sample size, sample inflation
simbolos: [n_c]
alias: [viviendas a visitar, tamaño de campo, sobremuestra por no respuesta, muestra bruta, muestra neta, inflar la muestra, cuántas puertas tocar, gross sample size]
preguntas: ["¿Cuántas viviendas tengo que llevar al campo?", "¿Cómo inflo la muestra por no respuesta?", "¿De 385 entrevistas a cuántas puertas paso?"]
respuesta: "Son las viviendas que hay que sortear para terminar con las entrevistas que necesitas, contando las que están vacías y las que no contestan."
formula: |
  $$n_c=\frac{\n{1}{n_0}\cdot\n{2}{\text{deff}}}{\n{3}{e}\cdot\n{4}{r}}$$
  1 arriba | entrevistas para el margen, con sorteo simple
  2 arriba | lo que se agrega por entrevistar en manzanas
  3 abajo | qué parte de las viviendas sirve
  4 abajo | qué parte de ellas contesta
  lee | las entrevistas que hacen falta, divididas entre la parte de las puertas que termina en entrevista.
figura: tamano-campo
confunde:
  - [cuanta-gente, "**\"Si contesta el 70 %, agrego 30 % de viviendas.\"** Es falso. Con 130 puertas y 70 % se logran 91 entrevistas, no 100. Se divide: $100/0.70=143$. La fórmula del margen dice cuántas entrevistas; esta dice cuántas puertas."]
---
## La idea
La fórmula del margen da **entrevistas terminadas**. En el campo se reparten **viviendas**, y varias se pierden en el camino:

1. **No sirven:** están vacías, son un negocio o no vive nadie de la edad buscada. Queda la parte $e$.
1. **No contestan:** nadie abre o no aceptan. Queda la parte $r$.

Las dos partes se multiplican, y el total se **divide** entre ese producto.

Los valores de $e$ y $r$ salen de la última encuesta parecida o de la [[prueba-piloto|prueba piloto]]. Cambian por zona: en un barrio de altos ingresos la respuesta puede ser la mitad que en uno rural. **Conviene hacer la cuenta por estrato** y no con un promedio de todo.

**No se suelta todo de golpe.** Se sortea la muestra completa y se divide al azar en paquetes. Se abre el primero y, si faltan entrevistas, el siguiente. Cada paquete abierto se trabaja hasta el final, con todas sus visitas. Si se deja a medias cuando se llega a la meta, quedan dentro solo los fáciles de encontrar.

## Un ejemplo resuelto
Quieres ±5 puntos: 385 entrevistas con sorteo simple. El [[deff|efecto de diseño]] es 1.5. De cada 100 viviendas sirven 90, y de esas contestan 70.
:::anota
$$\frac{385\cdot1.5}{0.90\cdot0.70}=\frac{\n{1}{578}}{\n{2}{0.63}}=\n{3}{917}$$
1 arriba | entrevistas que hay que terminar
2 abajo | de cada 100 puertas, 63 entrevistas
3 arriba | viviendas que se sortean
:::

Con 12 viviendas por manzana son 77 manzanas.

**La cuenta equivocada** suma los porcentajes, $578\cdot1.40=809$, y termina con $809\cdot0.63=510$ entrevistas. Faltarían 68 al final del campo, cuando ya cuesta más conseguirlas.

## Problemas
### Viviendas para 400 entrevistas
Necesitas 400 entrevistas terminadas. Sirve el 80 % de las viviendas y contesta la mitad de ellas. ¿Cuántas sorteas?
:::respuesta 1000 viviendas
Correcto.
:::
:::si 680
Sumaste los dos porcentajes que se pierden, 20 y 50, y agregaste 70 %. Se divide entre la parte que queda.
:::
:::si 800
Contaste solo a quienes no contestan. También hay viviendas que no sirven.
:::
:::si 500
Contaste solo las viviendas que no sirven.
:::
:::pista
De cada 100 puertas, ¿cuántas entrevistas salen?
:::
:::solución
$$\frac{400}{0.8\cdot0.5}=\frac{400}{0.4}=1000$$
:::
### Respuesta más baja de lo previsto
A mitad del campo contesta el 55 % y se había previsto 70 %. ¿Qué haces?
:::opciones
- Abrir otro paquete sorteado y terminar todas las visitas de los que ya están abiertos :: Correcto. Las nuevas viviendas también salieron por sorteo y tienen probabilidad conocida.
- Pedir que cada equipo complete con vecinos de la misma cuadra :: Elige el encuestador, y entran los que están en casa. Se pierde la probabilidad de cada uno.
- Repartir las viviendas que faltan y parar al llegar a la meta :: Los que se quedan sin visitar son los difíciles de encontrar.
:::
:::pista
¿Cuál opción conserva el sorteo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Llevar más viviendas no arregla el [[no-responde|sesgo por falta de respuesta]].** Recupera el margen. Si quienes no contestan son distintos, siguen faltando.
- **Con poblaciones poco comunes,** $e$ es muy chica y el número se dispara. Ahí convienen [[dos-fases|dos fases]].
- **Los resultados por grupo** necesitan su propia cuenta: 385 en total no son 385 por región.

## Para el informe
:::anota
"Para lograr 578 entrevistas se sortearon {1:917 viviendas, con una elegibilidad de 90 % y una respuesta de 70 % tomadas de la encuesta de 2023}. Se abrieron {2:los paquetes necesarios, siempre completos}."
1 arriba | de dónde salió cada número
2 abajo | nadie eligió a quién dejar fuera
:::

## Dónde leerlo
- @lohr(2.7) explica el tamaño de muestra y @lohr(5.4), el de una muestra por conglomerados.
- <a href="https://dhsprogram.com/pubs/pdf/DHSM4/DHS6_Sampling_Manual_Sept2012_DHSM4.pdf" target="_blank" rel="noreferrer">Manual de muestreo de las encuestas DHS (2012)</a>, abierto y en inglés, usa la misma cuenta con tasas de hogar y de persona.
