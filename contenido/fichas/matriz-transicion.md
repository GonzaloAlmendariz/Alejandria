---
en: transition matrix, income mobility
simbolos: []
alias: [movilidad, movilidad social, movilidad de ingresos, matriz de movilidad, transition matrix, salir de la pobreza, caer en la pobreza, pobreza crónica, pobreza transitoria, ascenso social]
preguntas: ["¿Quienes eran pobres siguen siéndolo?", "¿Cuánta gente sube o baja de grupo?"]
respuesta: "Es una tabla que cruza el grupo de cada persona antes con su grupo después. Dice cuántas se quedaron, subieron o bajaron. Pide entrevistar dos veces a las mismas."
formula: |
  $$\frac{\n{1}{80}}{\n{2}{200}}=\n{3}{40\,\%}$$
  1 arriba | salieron de la pobreza
  2 abajo | eran pobres al inicio
  3 arriba | probabilidad de salir
  lee | ochenta de doscientos es cuarenta por ciento.
figura: matriz-transicion
confunde:
  - [incidencia-crecimiento, "Dos encuestas a personas distintas dicen si el grupo pobre mejoró. No dicen si las mismas personas siguen ahí."]
  - [tabla-cruzada, "Es una tabla cruzada donde las filas y las columnas son la misma pregunta en dos momentos. Los porcentajes se leen por fila."]
---
## La idea
La pobreza de dos años puede ser igual, 20 %, con dos historias muy distintas: que sean las mismas personas o que sean casi todas otras. En un caso hace falta sacar a la gente de la pobreza. En el otro, evitar que caiga.

Para distinguirlas se siguen personas u hogares y se arma una tabla:

- **Las filas** son el grupo al inicio.
- **Las columnas** son el grupo al final.
- **La diagonal** tiene a quienes no cambiaron de grupo.

Cada fila suma 100 %. Se lee "de cada 100 que estaban aquí, tantos terminaron allá".

## Un ejemplo resuelto
Se entrevistó a 300 familias en 2019 y en 2024. En cada año se dividieron en tres grupos iguales según su ingreso. Son datos inventados.

| De / a | Bajo | Medio | Alto | Total |
|:--|--:|--:|--:|--:|
| Bajo | **62** | 28 | 10 | 100 |
| Medio | 27 | **46** | 27 | 100 |
| Alto | 11 | 26 | **63** | 100 |

:::anota
$$\frac{\n{1}{62+46+63}}{\n{2}{300}}=57\,\%$$
1 arriba | la diagonal: siguen en su grupo
2 abajo | todas las familias
:::

**Con qué se compara.** Si el ingreso de 2019 no tuviera nada que ver con el de 2024, en cada casilla habría 33 y seguirían en su grupo 33 %. Si nadie se moviera, 100 %. Aquí es 57 %.

Los que estaban abajo tienen 10 % de probabilidad de llegar arriba. Los que estaban arriba, 63 % de seguir ahí.

## Problemas
### Familias que subieron
En una tabla de 300 familias, 100 por grupo, del grupo bajo pasaron 28 al medio y 10 al alto. Del medio pasaron 27 al alto. ¿Qué porcentaje de las 300 subió de grupo?
:::respuesta 21.7 % 0.1
Correcto.
:::
:::si 65
Ese es el número de familias. Falta dividir entre 300.
:::
:::si 38
Esas son solo las que salieron del grupo bajo. También subieron algunas del medio.
:::
:::pista
Suma las tres casillas y divide entre todas.
:::
:::solución
$(28+10+27)/300=65/300=21.7\,\%$.
:::
### Entradas y salidas de la pobreza
De 1000 personas, 200 eran pobres. En un año salieron 80 y cayeron 40 de las que no eran. ¿Cuál es la pobreza al final, en porcentaje?
:::respuesta 16 %
Correcto.
:::
:::si 12
Contaste las que siguieron pobres. Faltan las 40 que cayeron.
:::
:::si 24
Sumaste las que salieron y restaste las que cayeron.
:::
:::pista
Siguen pobres 120. Se agregan 40.
:::
:::solución
$(200-80+40)/1000=16\,\%$. Bajó 4 puntos, y 40 de los 160 pobres de hoy no lo eran hace un año.
:::
### Movimiento que no ocurrió
Muchas familias declaran mal su ingreso, un año de más y otro de menos, al azar. ¿Qué le pasa a la tabla?
:::opciones
- Muestra más movimiento del que hubo :: Correcto. Una familia que no cambió aparece saltando de grupo por el error.
- Muestra menos movimiento :: Al azar nadie se queda quieto. El error mueve.
- No cambia, porque los errores se compensan :: Se compensan en el promedio. Aquí cada error cambia a una familia de casilla, y eso no se cancela.
:::
:::pista
Piensa en una familia que ganó lo mismo los dos años.
:::
:::solución
Muestra movimiento de más. En un estudio de Estados Unidos con padres e hijos, 30 % de los hijos del cuarto más pobre seguía en él. Al corregir el error de medición, 41 %.
:::

## Cuándo no vale
- **Con dos encuestas distintas** no se puede. Hace falta un panel, y se pierden sobre todo quienes se mudan: [[perdidas-panel]].
- **Un cambio de grupo puede ser de un sol.** Quien estaba justo bajo la línea y pasó justo encima cuenta como quien salió con holgura.
- **Con grupos iguales, si alguien sube, otro baja.** Que haya movimiento no quiere decir que haya progreso. Con una línea fija, como la de pobreza, todos pueden subir.
- **Cinco años no son una generación.** Comparar a padres e hijos es otra pregunta.
- **Para ver adónde lleva la tabla si se repite muchos años** está [[estado-estable]].

## En R
```r
M <- matrix(c(62, 28, 10, 27, 46, 27, 11, 26, 63), 3, byrow = TRUE,
            dimnames = list(de = c("bajo", "medio", "alto"), a = c("bajo", "medio", "alto")))
100 * sum(diag(M)) / sum(M)                          # 57, siguen en su grupo
100 * sum(M[upper.tri(M)]) / sum(M)                  # 21.7, subieron
100 * sum(M[lower.tri(M)]) / sum(M)                  # 21.3, bajaron
# Con datos: prop.table(table(grupo_2019, grupo_2024), 1)
```

## Para el informe
"De cada 100 familias que estaban en el tercio de menor ingreso en 2019, 62 seguían ahí en 2024 y 10 llegaron al de mayor ingreso. Se siguió a las mismas 300 familias."

## Dónde leerlo
Callaway, Li y Murtazashvili muestran <a href="https://arxiv.org/pdf/2107.09235" target="_blank" rel="noreferrer">cuánto movimiento falso produce el error de medición</a>, con padres e hijos de Estados Unidos. Es técnico y está en inglés; la tabla 2 se entiende sola.
