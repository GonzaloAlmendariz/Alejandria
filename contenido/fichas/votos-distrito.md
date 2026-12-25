---
en: electoral data, vote margin
simbolos: ["a", "b", "V"]
alias: [Infogob, JNE, ONPE, resultados electorales, votos válidos, votos emitidos, margen de victoria, alcaldes]
preguntas: ["¿Dónde veo cómo votó cada distrito?", "¿El porcentaje es de votos válidos o emitidos?"]
respuesta: "Infogob reúne candidatos y votaciones de cada distrito. El porcentaje cambia según se divida entre votos válidos o emitidos, y ganar por muy poco permite comparar distritos."
formula: |
  $$\text{margen}=\frac{\n{1}{a}-\n{2}{b}}{\n{3}{V}}$$
  1 arriba | votos de quien ganó
  2 arriba | votos del segundo
  3 abajo | votos válidos
  lee | el margen es la ventaja del ganador sobre el segundo, como parte de los votos válidos.
figura: votos-distrito
confunde:
  - [rd, "**\"Los distritos con alcalde del partido A gastan más, así que ese partido gasta más.\"** Es falso. También eran distintos quienes lo eligieron. Se comparan los que ganó y perdió por poco."]
---
## La idea
¿Cambia algo cuando gana una alcaldesa, o cuando alguien es reelegido? Para eso hace falta saber cómo votó cada uno. **Infogob,** del Jurado Nacional de Elecciones, reúne candidatos, listas y resultados, con historia desde 1931.

**Tres denominadores que se confunden:**

- **Electores:** todos los que podían votar.
- **Votos emitidos:** quienes fueron, con blancos y nulos.
- **Votos válidos:** sin blancos ni nulos.

El porcentaje de un candidato crece al pasar del primero al último. En distritos con muchos nulos la diferencia es grande.

**El margen sirve para evaluar.** Quien gana por 1 punto pudo perder. Los distritos donde un partido ganó por muy poco se parecen a aquellos donde perdió por muy poco. Compararlos se acerca a un sorteo: es una [[rd|regresión discontinua]].

## Un ejemplo resuelto
Un distrito con 5000 electores. Votaron 4000 y 1000 votos fueron blancos o nulos. Quien ganó tuvo 1050 y el segundo, 960.
:::anota
$$\frac{\n{1}{1050-960}}{\n{2}{3000}}=\n{3}{0.03}$$
1 arriba | noventa votos de ventaja
2 abajo | válidos: 4000 menos 1000
3 abajo | ganó por 3 puntos
:::
Y ganó con 35 % de los válidos, 26 % de los emitidos y **21 % de los electores.** "La población lo respalda" es una frase difícil de sostener.

## Problemas
### Porcentaje de votos válidos
Hubo 2500 votos emitidos y 500 fueron blancos o nulos. Una candidata tuvo 800. ¿Qué porcentaje de los válidos es?
:::respuesta 40
Correcto.
:::
:::si 32
Dividiste entre los emitidos.
:::
:::pista
¿Cuántos son válidos?
:::
:::solución
$800/2000=0.4$.
:::
### Margen de victoria
Hubo 6000 votos válidos. Ganó una lista con 2130 y la segunda tuvo 2010. ¿De cuántos puntos porcentuales fue el margen?
:::respuesta 2
Correcto.
:::
:::si 120
Son votos. Falta dividir entre los válidos.
:::
:::si 35.5
Es el porcentaje de quien ganó.
:::
:::pista
Resta y divide.
:::
:::solución
$120/6000=0.02$.
:::
### Alcaldesas y gasto social
Se comparan los distritos donde una mujer ganó por menos de 3 puntos con aquellos donde perdió por menos de 3. ¿A qué distritos se aplica el resultado?
:::opciones
- A los que tuvieron elecciones reñidas :: Correcto. Los demás pueden ser distintos.
- A todos los distritos del país :: No se comparó nada en los que se ganan por mucho.
- Solo a los que ganó una mujer :: El resultado sale de comparar los dos lados.
:::
:::pista
¿Qué distritos entraron a la comparación?
:::
:::solución
La primera. El método compara bien y habla de pocos: se dice cuántos distritos entraron.
:::

## Cuándo no vale
- **Pocos distritos reñidos.** Con márgenes de 1 punto quedan pocos y el resultado es muy incierto.
- **Partidos que cambian.** Muchos movimientos regionales existen para una sola elección. Seguir "al partido" no siempre es posible.
- **Cambio de alcalde a mitad de periodo.** Vacancias y revocatorias: quien ganó puede no haber gobernado.

## Para el informe
:::anota
"Ganó con {1:35 % de los votos válidos, que son 21 % de los electores}. {2:Le sacó 3 puntos} a la segunda lista."
1 arriba | las dos bases
2 abajo | el margen
:::

## Dónde leerlo
- Jurado Nacional de Elecciones, Infogob, descrito en <a href="https://alacip.org/cong13/447-coronado-7c.pdf" target="_blank" rel="noreferrer">este estudio sobre participación electoral</a>. No se abrió la base.
