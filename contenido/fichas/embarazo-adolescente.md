---
en: teenage pregnancy, women 15-19 ever pregnant
simbolos: []
alias: [embarazo adolescente, maternidad adolescente, madres de 15 a 19 años, alguna vez embarazada, teenage pregnancy, adolescent childbearing]
preguntas: ["¿Qué mide el porcentaje de embarazo adolescente?", "¿Es lo mismo que la tasa de fecundidad adolescente?"]
respuesta: "Es la parte de las mujeres de 15 a 19 años que ya es madre o está embarazada. A muchas todavía les faltan años para cumplir 20."
formula: |
  $$P=\frac{\n{1}{m}+\n{2}{e}}{\n{3}{t}}$$
  1 arriba | ya son madres
  2 arriba | primer embarazo, ahora
  3 abajo | todas las de 15 a 19 años
  lee | el porcentaje son las que ya son madres más las que esperan el primero, entre todas.
figura: embarazo-adolescente
confunde:
  - [fecundidad, "**\"El 14 % de las adolescentes queda embarazada cada año.\"** Es falso: es a cuántas ya les pasó, no cuántas por año. En la otra ficha se cuentan nacimientos por año. Aquí, mujeres a las que ya les ocurrió."]
---
## La idea
La cifra sale de tres preguntas: ¿ha tenido hijos?, ¿está embarazada?, ¿tuvo alguna pérdida? Con ellas hay **dos definiciones:**

- **Ya es madre o está embarazada del primero.** Es la de las series del INEI.
- **Alguna vez embarazada.** Suma a las que tuvieron una pérdida o un aborto y no tienen hijos. Da un poco más.

**Es una foto con edades mezcladas.** Una chica de 15 tiene cuatro años por delante. Una de 19 ya casi terminó. En el Perú, hacia 2014:

| Edad | Ya madres o embarazadas |
|--:|--:|
| 15 | 3.0 % |
| 16 | 5.9 % |
| 17 | 11.7 % |
| 18 | 20.7 % |
| 19 | 28.7 % |

**El promedio era 14 %.** Pero para saber a cuántas les pasa antes de cumplir 20, la pista buena es la última fila: **más de una de cada cuatro.**

**La tasa de fecundidad adolescente es otra cosa:** nacimientos en un año por cada 1000 mujeres de 15 a 19. Baja en cuanto cambia lo que pasa hoy. El porcentaje arrastra lo de años anteriores.

## Un ejemplo resuelto
Son datos inventados. Dos distritos tienen los **mismos** porcentajes por edad, los de la tabla. Cambia cuántas chicas de cada edad viven ahí:

:::anota
$$\n{1}{\frac{3.0+5.9+11.7+20.7+28.7}{5}}=14.0\,\%$$
1 arriba | cien de cada edad
:::
En el otro distrito, las de 18 y 19 se van a estudiar a la ciudad, y queda la mitad:
$$\frac{100\cdot(3.0+5.9+11.7)+50\cdot(20.7+28.7)}{400}=11.3\,\%$$
**Parece que le va mejor, y a cada edad le va igual.** Por eso se da también la cifra de las de 18 y 19, o se ajusta por edad.

## Problemas
### Porcentaje de un distrito
De 400 mujeres de 15 a 19 años, 34 ya son madres y 10 están embarazadas por primera vez. ¿Qué porcentaje es?
:::respuesta 11
Correcto.
:::
:::si 8.5
Faltan las que están embarazadas.
:::
:::si 44
Ese es el número de mujeres.
:::
:::pista
$(34+10)/400$.
:::
:::solución
$$\frac{44}{400}=11\,\%$$
:::
### Embarazos con pérdida
De 500 adolescentes, 40 son madres, 12 esperan su primer hijo y 8 tuvieron una pérdida y no tienen hijos ni están embarazadas. ¿Qué porcentaje estuvo alguna vez embarazada?
:::respuesta 12
Correcto.
:::
:::si 10.4
Faltan las que tuvieron una pérdida.
:::
:::si 8
Contaste solo a las madres.
:::
:::pista
$(40+12+8)/500$.
:::
:::solución
$$\frac{60}{500}=12\,\%$$
:::
### Resultado de un programa
Un programa de dos años trabajó con chicas de 14 y 15. Al terminar, el porcentaje de 15 a 19 años no cambió. ¿Qué se mira?
:::opciones
- A las que ahora tienen 16 y 17, comparadas con las de esa edad antes o en otro lugar :: Correcto. Ellas son las que pasaron por el programa.
- Nada más: no funcionó :: Las de 18 y 19 nunca estuvieron en él, y pesan mucho en la cifra.
- El número de partos del hospital :: Mezcla edades y a gente de otros distritos.
:::
:::pista
¿Quiénes recibieron el programa y qué edad tienen hoy?
:::
:::solución
La primera. También sirve la tasa de nacimientos del último año a esas edades.
:::

## Cuándo no vale
- **Menores de 15.** Casi ninguna encuesta de hogares las incluye. Se usan nacimientos registrados, y un embarazo a esa edad obliga a pensar en abuso.
- **Preguntas delante de la madre.** Muchas no lo contarán. Se busca un lugar aparte.
- **Llamar "no deseado" a todo.** Se pregunta si lo quería entonces, después o nunca.
- **Definiciones mezcladas en una serie.** Se dice cuál se usó en cada año.

## En R
```r
p <- c(3.0, 5.9, 11.7, 20.7, 28.7)
round(c(iguales = mean(p), pocas_mayores = weighted.mean(p, c(2, 2, 2, 1, 1))), 1)   # 14.0 11.3
```

## Para el informe
:::anota
"{1:El 11 % de las mujeres de 15 a 19 años ya es madre o está embarazada por primera vez}. {2:A los 19 años son el 24 %}. {3:No incluye pérdidas}."
1 arriba | la definición completa
2 abajo | casi toda la adolescencia
3 abajo | lo que queda fuera
:::

## Dónde leerlo
- <a href="https://dhsprogram.com/data/Guide-to-DHS-Statistics/Teenage_Pregnancy_and_Motherhood.htm" target="_blank" rel="noreferrer">Programa DHS, embarazo y maternidad en adolescentes</a>, abierto, en inglés. Las cuatro cifras y su cuenta.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/fecundiad-adolescente.pdf" target="_blank" rel="noreferrer">INEI, fecundidad adolescente</a>, abierto. Los porcentajes por edad en el Perú, de 2010 a 2014.
