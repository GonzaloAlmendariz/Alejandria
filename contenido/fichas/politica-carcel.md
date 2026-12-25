---
en: what works, incarceration and reoffending
simbolos: ["e", "s"]
alias: [reincidencia, reinserción, prisión y empleo, penas, recidivism, sesgo de selección]
preguntas: ["¿La prisión hace que se delinca más o menos después?", "¿Por qué la comparación simple da al revés?"]
respuesta: "En Noruega, quienes van a prisión delinquen más después. Al comparar casos iguales con jueces distintos, la prisión los hizo delinquir menos."
formula: |
  $$\text{diferencia vista}=\n{1}{e}+\n{2}{s}$$
  1 arriba | efecto de la prisión
  2 abajo | diferencia que ya había
  lee | la diferencia que se ve es el efecto de la prisión, más la diferencia que ya había entre los dos grupos.
figura: politica-carcel
confunde:
  - [evaluador-azar, "**\"Los que fueron a prisión reinciden más, así que la prisión los empeora.\"** Es falso como prueba. Un juez manda a prisión a los casos más graves. Esa ficha explica cómo se usa que el juez toque al azar."]
  - [regresion-media, "Quien entra a un programa en su peor momento suele mejorar solo. Es otra forma de confundir."]
---
## La idea
Se comparan dos grupos de condenados: los que fueron a prisión y los que recibieron otra pena. Los primeros vuelven a delinquir más. **Eso ya se esperaba antes de la pena,** porque a prisión van los casos más graves.

En Noruega el juez se asigna casi al azar, y unos jueces son más duros que otros. Dos casos iguales pueden terminar distinto. Comparando así, en cinco años:

- La prisión **bajó 29 puntos** la probabilidad de volver a delinquir.
- El efecto está en quienes **no trabajaban antes**. Dentro siguieron programas de empleo, y después trabajaron más.
- A quienes ya tenían trabajo, la prisión no les cambió la reincidencia y **les quitó el empleo** por años.

**Antes de citarlo aquí, mira qué se comparó.** Es una prisión noruega, con programas de trabajo, frente a penas en libertad. No dice nada de una cárcel llena y sin programas.

En la cuenta, $e$ es el efecto y $s$ la diferencia que ya había.

## Un ejemplo resuelto
Reincide el 60 % de quienes fueron a prisión y el 50 % de los demás. Un estudio con jueces al azar halla que la prisión baja la reincidencia 15 puntos. Son cifras inventadas.
:::anota
$$\n{1}{-15}+\n{2}{25}=\n{3}{10}$$
1 arriba | la prisión baja
2 abajo | ya eran casos más graves
3 arriba | lo que se ve
:::
Los dos grupos ya se diferenciaban en 25 puntos. La prisión quitó 15 y todavía se ven 10 en contra.

**La comparación simple no solo exageró: cambió el signo.** Pasa en todo servicio que recibe a los casos más difíciles: hospitales, tutorías, refugios.

## Problemas
### Diferencia que ya había
Los alumnos con tutoría sacan 6 puntos menos que los demás. Un sorteo muestra que la tutoría sube 4 puntos. ¿Cuántos puntos menos habrían sacado sin ella?
:::respuesta 10
Correcto.
:::
:::si 2
Restaste. La tutoría ya había acortado la distancia.
:::
:::si 6
Es lo que se ve, con la tutoría incluida.
:::
:::pista
La tutoría ya les dio 4.
:::
:::solución
$6+4=10$.
:::
### Efecto real
En un hospital grande muere el 8 % y en uno chico el 5 %. Si recibieran pacientes iguales, los casos más graves explican 4 puntos de diferencia. ¿Cuántos puntos **baja** la mortalidad el hospital grande?
:::respuesta 1
Correcto.
:::
:::si 3
Es la diferencia que se ve.
:::
:::si 7
Sumaste en lugar de restar.
:::
:::pista
Se ven 3 puntos más y se explicaban 4.
:::
:::solución
$3=e+4$, así que $e=-1$: baja 1 punto.
:::
### Citar el estudio
Un congresista cita el estudio noruego para pedir más cárcel en su país. ¿Qué contestas?
:::opciones
- Que se midió una prisión con programas de empleo, y eso es lo que habría que comparar :: Correcto. El efecto venía de quienes entraron a esos programas.
- Que tiene razón, bajó 29 puntos :: Vale para esas prisiones y esos casos.
- Que el estudio está mal, porque quien va a la cárcel reincide más :: Es la comparación simple que el estudio corrige.
:::
:::pista
¿Qué recibían dentro?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Solo habla de casos dudosos,** en que un juez manda a prisión y otro no. No de delitos muy graves.
- **Si el juez cambia otras cosas además de la prisión,** como el monto de la multa, el método se complica.
- **Se mide lo que llega al registro.** Un delito que nadie descubre no aparece.

## Para el informe
:::anota
"{1:La comparación simple dice lo contrario}, porque {2:a prisión van los casos más graves}. El estudio que lo corrige es de {3:prisiones con programas de empleo}."
1 arriba | la cifra que circula
2 abajo | por qué engaña
3 abajo | hasta dónde vale
:::

## Dónde leerlo
- Bhuller, Dahl, Løken y Mogstad, <a href="https://www.nber.org/papers/w22648" target="_blank" rel="noreferrer">Incarceration, Recidivism and Employment</a>, en inglés. Se leyó el resumen.
