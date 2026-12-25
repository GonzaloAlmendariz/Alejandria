---
en: removal sampling, depletion method
simbolos: []
alias: [remoción, método de remoción, método de agotamiento, dos pasadas, pesca eléctrica, zippin, depletion, removal method, two-pass removal]
preguntas: ["¿Cuántos quedan si en la segunda pasada salieron menos?", "¿Cómo estimo un total con dos revisiones?"]
respuesta: "Se retira lo que se encuentra y se vuelve a buscar igual. Lo que baja de una pasada a la otra dice qué parte se atrapa y cuántos había."
formula: |
  $$N=\frac{\n{1}{a}^2}{\n{2}{a-b}}$$
  1 arriba | los de la primera pasada
  2 abajo | cuánto bajó la segunda
  lee | había los de la primera pasada al cuadrado, entre la diferencia de las dos.
figura: remocion
confunde:
  - [captura, "**\"En dos pasadas saqué 84, así que había 84.\"** Es falso: en la segunda todavía salieron 24, y quedaron otros. En la otra ficha se marca y se devuelve. Aquí se retira, y no hace falta reconocer a nadie."]
---
## La idea
En un tramo de río se pesca con red y salen 60 truchas. Se guardan en un balde. Se repite, con el mismo cuidado, y salen 24. **La segunda pasada trajo menos porque quedaban menos.**

Si en cada pasada se atrapa la misma parte, la baja lo dice. De 60 a 24 es una caída de 60 %. Entonces en cada pasada se atrapa el 60 %. **Y si 60 es el 60 %, había 100.**

**Dos condiciones, y la segunda falla seguido:**
1. Nadie entra ni sale entre las pasadas. En el río se ponen mallas a los lados.
1. Todos son igual de fáciles de atrapar, en las dos pasadas. En la realidad, los más fáciles salen primero. Quedan los escondidos, la segunda pasada trae muy pocos y el total sale **más bajo que el verdadero**.

**Sirve para revisar trabajo.** Una persona corrige errores en una base y encuentra 60. Vuelve a pasar con el mismo cuidado y encuentra 24. Con la misma cuenta, había unos 100 y quedan 16. También ahí los errores difíciles se quedan, así que 16 es un mínimo.

## Un ejemplo resuelto
Son las 60 y 24 truchas, inventadas:
:::anota
$$N=\frac{\n{1}{60^2}}{\n{2}{60-24}}=100$$
1 arriba | la primera pasada, al cuadrado
2 abajo | la baja: 36
:::
La parte que se atrapa es $36/60=0.60$. Quedaron $100-84=16$ en el río.

**El error es grande.** Aun con todo a favor, el error estándar es de unas 10 truchas. Con capturas chicas crece mucho.

**Qué pasa si las que quedan son más mañosas.** Había 100 y la primera pasada atrapa el 60 %: salen 60. La segunda atrapa solo el 40 % de las 40 que quedan: salen 16. La cuenta da $60^2/44=82$. **Faltan 18 y nada en los datos lo avisa.** Una tercera pasada ayuda a notarlo.

## Problemas
### Total de truchas
En la primera pasada salen 40 y en la segunda, 8. ¿Cuántas había?
:::respuesta 50
Correcto. Se retiraron 48 y quedarían 2.
:::
:::si 48
Esas son las que salieron. Falta contar las que quedaron.
:::
:::si 1.25
Falta elevar 40 al cuadrado.
:::
:::pista
$40^2/(40-8)$.
:::
:::solución
$$\frac{1600}{32}=50$$
:::
### Errores que se encuentran
Alguien revisa una base y corrige 80 errores. La revisa otra vez, con el mismo cuidado, y corrige 32. ¿Qué porcentaje de los errores encuentra en cada pasada?
:::respuesta 60
Correcto. Entonces había unos 133 y quedan 21.
:::
:::si 40
Esa es la parte que se le escapa.
:::
:::si 71.4
Dividiste 80 entre los 112 corregidos. Faltan los que siguen ahí.
:::
:::pista
¿Qué parte de 80 bajó?
:::
:::solución
$$\frac{80-32}{80}=60\,\%$$
:::
### Segunda pasada igual que la primera
En un arroyo salen 12 peces y luego 13. ¿Qué se informa?
:::opciones
- Que el método no permite estimar el total, y se hace una tercera pasada o se cambia de método :: Correcto. Sin una baja no se sabe qué parte se atrapa.
- Que había 25 :: Si la segunda trajo tantos como la primera, deben quedar muchos más.
- Que la población es infinita :: La fórmula se rompe por el azar de capturas tan chicas. El arroyo tiene un número de peces, y con esto no se sabe cuál.
:::
:::pista
¿Cuánto vale la resta de abajo?
:::
:::solución
La primera. En un estudio de ríos de Islandia pasó en seis de 200 muestreos, y los seis tenían pocas capturas.
:::

## Cuándo no vale
- **Se atrapa poco cada vez.** Con menos de un tercio por pasada, el resultado salta de una muestra a otra.
- **Pocas capturas.** Con diez o quince, el azar manda.
- **Cambia quien busca,** el equipo o el tiempo. Las pasadas tienen que ser iguales.
- **Dos personas por separado.** Si cada una revisa todo y se comparan sus listas, conviene la [[captura|captura y recaptura]], que usa las coincidencias.

## En R
```r
remocion <- function(a, b) c(total = a^2 / (a - b), parte = (a - b) / a,
                             error = a * b * sqrt(a + b) / (a - b)^2)
round(remocion(60, 24), 2)          # 100.00 0.60 10.18
round(remocion(60, 16)[1])          # 82
round(remocion(80, 32)[1:2], 2)     # 133.33 0.60
```

## Para el informe
:::anota
"En dos pasadas iguales se retiraron {1:60 y 24 truchas}. Se estima que {2:había 100, con un error estándar de 10}. {3:La cifra puede ser baja, porque los peces más difíciles salen al final}."
1 arriba | cada pasada por separado
2 abajo | la estimación y su error
3 abajo | hacia dónde falla
:::

## Dónde leerlo
- <a href="https://tidyecology.com/posts/removal-sampling-depletion/" target="_blank" rel="noreferrer">Tidy Ecology, muestreo por remoción</a>, abierto, en inglés. La cuenta en R, y qué pasa si los animales aprenden.
- <a href="https://ias.is/wp-content/uploads/Icelandic_Agricultural_Sciences_18_2005/Evaluation-of-single-pass-electric-fishing-to-detect.pdf" target="_blank" rel="noreferrer">Una pasada o varias en ríos de Islandia</a>, abierto, en inglés. Qué parte de los peces se atrapa y cuánto cambia de un sitio a otro.
