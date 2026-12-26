---
en: allocation of undecided voters, late deciders
simbolos: []
alias: [indecisos, no sabe por quién votar, voto de última hora, asignar indecisos, undecided voters, late deciders]
preguntas: ["¿Cómo se reparten los indecisos?", "¿Pueden los indecisos cambiar al ganador?"]
respuesta: "Es decidir a quién sumar los que aún no eligen. Más útil que un reparto es calcular qué parte de ellos necesita cada opción para ganar."
formula: |
  $$s=\frac{\n{1}{\tfrac12V}-\n{2}{a}}{\n{3}{i}}$$
  1 arriba | la mitad de los válidos
  2 arriba | lo que ya tiene
  3 abajo | los indecisos
  lee | la parte que necesita es la mitad de los válidos menos lo que ya tiene, entre los indecisos.
figura: reparto-indecisos
confunde:
  - [voto-valido, "**\"Se quitan los indecisos y ya está.\"** Es falso que eso sea neutral: equivale a repartirlos como a los demás. En la otra ficha se ve el rango completo. Aquí, qué reparto haría falta y qué tan creíble es."]
---
## La idea
Faltan dos semanas y 14 de cada 100 no saben por quién votar. **La cifra que se publica depende de qué se haga con ellos.**

| Qué se hace | Qué supone |
|:--|:--|
| Quitarlos | Que se reparten igual que los decididos |
| Preguntar hacia quién se inclinan | Que esa inclinación se mantiene |
| Repartir según su perfil | Que votan como los de su edad y zona |
| Dejarlos a la vista | Nada |

**La segunda es barata y casi siempre conviene.** "Si tuviera que decidir hoy, ¿hacia quién se inclina más?" Una buena parte contesta. Se publican las dos cifras.

**A veces se cargan hacia un lado.** En la elección presidencial de Estados Unidos de 2016, entre 11 y 15 % de los votantes de cuatro estados disputados decidió en la última semana. En Wisconsin, esos votos fueron 59 contra 30. La asociación de encuestadores de ese país lo señaló como una de las causas de que fallaran las encuestas de los estados.

**No todos son indecisos.** Algunos ya decidieron y no quieren decirlo, y otros no irán. Se distingue preguntando aparte si piensa ir y si ya decidió.

## Un ejemplo resuelto
Son datos inventados, para una segunda vuelta. De cada 100 entrevistados, A tiene 38, B tiene 36, hay 14 indecisos y 12 votarían en blanco o nulo. Si todos los indecisos eligen, los válidos serán 88.

:::anota
$$\frac{\n{1}{44}-\n{2}{38}}{\n{3}{14}}=42.9\,\%$$
1 arriba | la mitad de 88
2 arriba | lo que tiene A
3 abajo | por repartir
:::
**A gana si se lleva más del 42.9 % de los indecisos.** B necesita más del 57.1 %.

| Reparto | A, votos válidos |
|:--|--:|
| Como los decididos | 51.4 % |
| Mitad y mitad | 51.1 % |
| Dos de cada tres para B | 48.5 % |

**Quien lee ya puede juzgar:** ¿hay motivos para que tantos se vayan con B?

## Problemas
### Parte necesaria
A tiene 40, B tiene 34 y hay 16 indecisos. Los votos en blanco son 10. Si todos deciden, ¿qué porcentaje de los indecisos necesita B para empatar?
:::respuesta 68.75 0.1
Correcto.
:::
:::si 31.25
Eso es lo que necesita A.
:::
:::si 100
Usaste la mitad de 100. Los blancos no son válidos: son 90.
:::
:::pista
La mitad de 90 es 45. A B le faltan 11.
:::
:::solución
$$\frac{45-34}{16}=68.75\,\%$$
:::
### Reparto proporcional
A tiene 33, B tiene 27 y el resto no decide o votará en blanco. Si se quitan todos ellos, ¿qué porcentaje tiene A?
:::respuesta 55
Correcto.
:::
:::si 33
Ese es sobre todos los entrevistados.
:::
:::si 53
Le sumaste a A la mitad de los 40 que faltan.
:::
:::pista
$33/(33+27)$.
:::
:::solución
$$\frac{33}{60}=55\,\%$$
:::
### Indecisos por perfil
La mayoría de los indecisos son mujeres jóvenes de zonas rurales. Entre las que ya decidieron, B gana 2 a 1. ¿Qué se hace?
:::opciones
- Mostrar el resultado con ese reparto y con el proporcional :: Correcto. Son dos supuestos razonables, y la distancia entre ellos es información.
- Usar solo ese reparto :: Las indecisas de un grupo pueden ser distintas de las que ya decidieron.
- Usar solo el proporcional :: Se deja de lado lo que se sabe de quiénes son.
:::
:::pista
¿Es seguro alguno de los dos supuestos?
:::
:::solución
La primera. Si los dos dan el mismo ganador, se dice. Si no, también.
:::

## Cuándo no vale
- **Muchas listas.** Con diez opciones no hay una sola parte necesaria. Se mira quién pasa a segunda vuelta con varios repartos.
- **Los decididos también cambian.** La cuenta supone que quien ya eligió se queda. En una campaña movida, no.
- **El azar de la encuesta** se suma a esto. Si A tiene 38 con un margen de 3, la parte que necesita también se mueve.

## En R
```r
a <- 38; b <- 36; i <- 14; V <- a + b + i
round(100 * (V / 2 - a) / i, 1)                                # 42.9
s <- c(a / (a + b), 1 / 2, 1 / 3)
round(100 * (a + i * s) / V, 1)                                # 51.4 51.1 48.5
```

## Para el informe
:::anota
"{1:A tiene 38 %, B 36 % y el 14 % no decide}. {2:B ganaría si lo eligen más de 57 de cada 100 indecisos}. {3:Entre los que dicen inclinarse por alguien, B recibe 52}."
1 arriba | lo medido, sin repartir
2 abajo | lo que haría falta
3 abajo | la mejor pista que hay
:::

## Dónde leerlo
- <a href="https://aapor.org/wp-content/uploads/2023/01/AAPOR-2016-Election-Polling-Report.pdf" target="_blank" rel="noreferrer">AAPOR, evaluación de las encuestas de 2016 en Estados Unidos</a>, abierto, en inglés. Quiénes decidieron tarde y por quién.
