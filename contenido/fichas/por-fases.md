---
en: phase-in design, stepped wedge
simbolos: ["Y_ya", "Y_aún"]
alias: [entrada por fases, entrada escalonada, implementación gradual, diseño escalonado, cuña escalonada, stepped wedge, phase-in, randomized phase-in, rollout, lista de espera]
preguntas: ["El programa llegará a todos, pero no a la vez, ¿puedo evaluarlo?", "¿Cómo hago un grupo de control si nadie puede quedar fuera?"]
respuesta: "Consiste en sortear el orden en que entra cada lugar. Mientras unos ya tienen el programa y otros esperan, se comparan en la misma fecha."
formula: |
  $$\hat\tau_t=\n{1}{\bar Y_{\text{ya}}}-\n{2}{\bar Y_{\text{aún}}}$$
  1 arriba | promedio de los que ya entraron
  2 abajo | de los que esperan, el mismo año
  lee | el efecto en un año es el promedio de los lugares que ya entraron menos el de los que todavía esperan.
figura: por-fases
confunde:
  - [prohibidas, "**\"Si entran por etapas, comparo a cada lugar con su propio pasado.\"** Es falso, porque también cambió el año. Se compara con los que aún esperan. La otra ficha trata el caso en que el orden no se sorteó y una regresión mezcla mal las fechas."]
  - [sorteo, "Se sortea quién recibe. Aquí todos reciben, y se sortea cuándo."]
---
## La idea
Un programa de lectura llegará a 90 distritos. Solo hay equipo para 30 por año, así que tardará tres años. Alguien tiene que ser el primero, y ese orden se puede sortear. Es un **sorteo por fases** (*phase-in design*).

El primer año hay 30 distritos con programa y 60 que esperan. El segundo, 60 y 30. Al tercero ya no queda nadie esperando, y la comparación termina.

Si se mide a todos los distritos en cada etapa, desde antes de empezar hasta el final, en salud se llama **diseño escalonado** (*stepped wedge*).

## Un ejemplo resuelto
Nota promedio de cada grupo de 30 distritos. Datos inventados. En negrita, los que ya tienen el programa.

| Grupo | Antes | Año 1 | Año 2 |
|---|---|---|---|
| Entra el año 1 | 50 | **58** | **64** |
| Entra el año 2 | 50 | 52 | **60** |
| Entra el año 3 | 50 | 52 | 54 |

- **Efecto de un año de programa:** en el año 1, $58-52=6$ puntos. En el año 2, el segundo grupo da $60-54=6$.
- **Efecto de dos años:** $64-54=10$ puntos.

El primer grupo subió 8 puntos en su primer año, de 50 a 58. Dos de esos puntos los subieron también quienes esperaban:
:::anota
$$\n{1}{(58-50)}-\n{2}{(52-50)}=\n{3}{6}$$
1 arriba | lo que subió el primer grupo
2 abajo | lo que subieron los que esperan
3 arriba | lo que se debe al programa
:::

## Problemas
### Efecto en el primer año
Todos los distritos tenían 60 puntos al inicio. Al terminar el primer año, los que entraron tienen 71 y los que esperan, 66. ¿Cuál es el efecto?
:::respuesta 5
Correcto.
:::
:::si 11
Eso subieron los que entraron. Los que esperan también subieron, y no fue por el programa.
:::
:::si 6
Eso subieron los que esperan.
:::
:::pista
Compara a los dos grupos en la misma fecha.
:::
:::solución
$71-66=5$ puntos. Como el orden se sorteó y todos empezaron en 60, basta la diferencia al final.
:::
### Efecto más largo que se puede medir
Un programa entra en cuatro fases, una al inicio de cada año. ¿Cuántos años de programa tiene el primer grupo justo antes de que entre el último?
:::respuesta 3
Correcto. Es lo más largo que se puede comparar con alguien sin programa.
:::
:::si 4
Al cuarto año el último grupo ya entró y no queda comparación.
:::
:::pista
El último grupo entra al inicio del cuarto año.
:::
:::solución
$4-1=3$ años. Si el resultado que importa tarda cinco años en aparecer, este diseño no lo puede ver.
:::
### Distritos que esperan
Los alcaldes saben que el programa les llegará el próximo año y dejan de comprar libros mientras tanto. ¿Qué le pasa al efecto estimado?
:::opciones
- Sale mayor que el real :: Correcto. Los que esperan bajaron por la espera, y esa baja se suma a la ventaja de los que ya entraron.
- Sale menor que el real :: Eso ocurriría si, al saberlo, se adelantaran y empezaran a hacer algo parecido.
- No cambia, porque hubo sorteo :: El sorteo iguala a los grupos al inicio. No impide que la espera cambie a uno.
:::
:::pista
¿Qué grupo cambió, y hacia dónde?
:::
:::solución
La primera. Conviene comunicar las fechas sin prometer de más y medir también lo que hacen los que esperan.
:::

## Cuándo no vale
- **No mide el largo plazo.** Cuando entra la última fase ya no hay con quién comparar.
- **Si la espera cambia a la gente,** los que esperan dejan de mostrar qué habría pasado sin programa.
- **El tiempo siempre se descuenta.** Con el correr de los años hay cada vez más lugares con programa. Lo que habría mejorado solo se confunde con el efecto si no se comparan lugares en la misma fecha.
- **No siempre ahorra lugares.** Depende de cuánto se parezca la gente dentro de cada uno. Con 30 personas por lugar y dos etapas, un cálculo publicado pide 85 lugares si la correlación dentro del lugar es 0.01, contra 34 en un sorteo común. Si es 0.25, pide otra vez 85, contra 217.
- **Lo que se sortea son lugares,** y ese es el número que cuenta para el error: ve [[sortear-manzanas|asignación por manzanas]].

## En R
```r
d <- expand.grid(grupo = 1:3, anio = 0:2)
d$nota <- c(50, 50, 50, 58, 52, 52, 64, 60, 54)
d$anios_con <- pmax(0, d$anio - d$grupo + 1)          # años que lleva con el programa
coef(lm(nota ~ factor(anios_con) + factor(anio) + factor(grupo), data = d))[2:3]   # 6 y 10
```

## Para el informe
:::anota
"El orden de ingreso de los distritos {1:se definió por sorteo público}. El efecto de dos años se estimó {2:con los distritos que aún no ingresaban}. No se puede estimar un efecto de más de dos años."
1 arriba | por qué los grupos se parecen
2 abajo | en la misma fecha, no contra su pasado
:::

## Dónde leerlo
- J-PAL, <a href="https://www.povertyactionlab.org/sites/default/files/Resource%20Hub_Read_%20HT%20Randomize%20Methods%20w_%20Examples.pdf" target="_blank" rel="noreferrer">formas de sortear, con ejemplos</a>, en inglés. Explica cuándo sirve la entrada por fases y por qué no permite ver el largo plazo.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4687983" target="_blank" rel="noreferrer">Comparación de tamaños de muestra en diseños por conglomerados y escalonados</a>, en inglés. De su fórmula salen los 85, 34 y 217 lugares.
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4815956" target="_blank" rel="noreferrer">El diseño escalonado y el paso del tiempo</a>, en inglés. Discute cuándo conviene frente a un sorteo común.
