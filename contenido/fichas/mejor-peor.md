---
en: best-worst scaling, MaxDiff
simbolos: [B, W, r]
alias: [mejor y peor, maxdiff, best-worst scaling, escalamiento mejor peor, jerarquía de atributos, priorización, ranking de atributos]
preguntas: ["¿Cómo ordeno prioridades si todo es importante?", "¿Qué es MaxDiff?", "¿Cuántas tarjetas muestro?"]
respuesta: "La persona ve pocas opciones a la vez y marca la mejor y la peor. Al juntar muchas tarjetas sale un orden de prioridades con distancias."
formula: |
  $$\text{puntaje}=\frac{\n{1}{B}-\n{2}{W}}{\n{3}{\text{veces mostrada}}}$$
  1 arriba | cuántas veces la marcaron como la mejor
  2 arriba | cuántas como la peor
  3 abajo | en todas las tarjetas y personas
  lee | las veces que fue la mejor menos las que fue la peor, entre las veces que apareció.
figura: mejor-peor
confunde:
  - [conjunto, "**\"Un puntaje de cero quiere decir que no le importa a nadie.\"** Es falso. Quiere decir que quedó en medio de esta lista. El análisis conjunto compara paquetes completos con varias características. Aquí se comparan elementos sueltos."]
---
## La idea
Pide que califiquen de 1 a 5 diez mejoras para un mercado. Casi todas reciben 4 o 5, y no sabes por dónde empezar. Con **mejor y peor** la persona tiene que elegir:

| Lo más importante | | Lo menos importante |
|:-:|:--|:-:|
| ○ | Baños limpios | ● |
| ○ | Más seguridad | ○ |
| ● | Precios a la vista | ○ |
| ○ | Horario más largo | ○ |

Cada tarjeta lleva 4 o 5 elementos. La persona ve varias, con combinaciones distintas. **Cada elemento debe aparecer el mismo número de veces**, y con todos los demás.

**Cuántas tarjetas.** Con $J$ elementos, $k$ por tarjeta y $r$ apariciones de cada uno:
:::anota
$$\text{tarjetas}=\frac{\n{1}{J\cdot r}}{\n{2}{k}}$$
1 arriba | todas las apariciones que hacen falta
2 abajo | cuántas caben en cada tarjeta
lee | elementos por apariciones, entre los que entran en una tarjeta.
:::
Lo usual es que cada persona vea cada elemento unas tres veces.

## Un ejemplo resuelto
Son datos inventados. Hay 8 mejoras, 4 por tarjeta y 3 apariciones: $8\cdot3/4=6$ tarjetas por persona. Contestan 100 personas, así que cada mejora se mostró 300 veces.

"Precios a la vista" fue la mejor 150 veces y la peor, 30.
:::anota
$$\frac{\n{1}{150}-\n{2}{30}}{\n{3}{300}}=\n{4}{0.40}$$
1 arriba | la mejor
2 arriba | la peor
3 abajo | 100 personas por 3 apariciones
4 abajo | va de -1 a 1
:::

"Más seguridad" tuvo 90 y 90: cero. **No es indiferencia.** A un grupo le importa mucho y a otro, casi nada. Conviene mirar los dos números y no solo la resta.

## Problemas
### Puntaje de una mejora
Una mejora se mostró 400 veces. La marcaron como la mejor 120 veces y como la peor, 200. ¿Cuál es su puntaje?
:::respuesta -0.2
Correcto. Queda por debajo del medio de la lista.
:::
:::si 0.3
Usaste solo las veces que fue la mejor.
:::
:::si 0.2
El tamaño está bien. Fue la peor más veces que la mejor, así que es negativo.
:::
:::pista
Primero la mejor, después la peor.
:::
:::solución
$$\frac{120-200}{400}=-0.20$$
:::
### Tarjetas por persona
Tienes 12 elementos y quieres 4 por tarjeta. Cada persona debe ver cada elemento 3 veces. ¿Cuántas tarjetas contesta?
:::respuesta 9
Correcto. Son unas 9 decisiones dobles, que caben en pocos minutos.
:::
:::si 3
Con 3 tarjetas cada elemento aparece una sola vez.
:::
:::si 36
Esas son las apariciones. En cada tarjeta entran 4.
:::
:::pista
¿Cuántas apariciones hay en total?
:::
:::solución
$$\frac{12\cdot3}4=9$$
:::

## Cuándo no vale
- **El resultado es relativo.** Dice qué va antes que qué. Si ninguna mejora le interesa a la gente, igual habrá una primera.
- **La lista manda.** Si falta la mejora que todos quieren, no aparece. Se arma con entrevistas o [[grupos-focales|grupos focales]].
- **Agregar un elemento después** obliga a repetir el estudio.
- **Cansa.** Más de 15 tarjetas seguidas, y se empieza a contestar sin leer.
- **La persona no puede empatar.** Si dos le dan igual, elige una de todos modos.

## En R
```r
d <- data.frame(mejora = c("precios", "seguridad", "baños"), mejor = c(150, 90, 40), peor = c(30, 90, 130))
d$puntaje <- (d$mejor - d$peor) / 300
d[order(-d$puntaje), c("mejora", "puntaje")]        # precios 0.4, seguridad 0.0, baños -0.3
12 * 3 / 4                                          # 9 tarjetas
```

## Para el informe
:::anota
"La prioridad más alta fue tener los precios a la vista ({1:puntaje de 0.40}). {2:La seguridad divide a los entrevistados: 30 % la puso primera y 30 %, última}."
1 arriba | se explica que va de -1 a 1
2 abajo | el cero escondía dos grupos
:::

## Dónde leerlo
- <a href="https://www.abdn.ac.uk/staffpages/uploads/s01nk3/Introduction_to_Best_Worst_Scaling_approaches.pdf" target="_blank" rel="noreferrer">Universidad de Aberdeen, introducción al método</a>, abierto y en inglés. Explica cómo se arman las tarjetas, el puntaje y sus límites.
