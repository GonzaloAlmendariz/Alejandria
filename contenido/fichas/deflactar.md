---
en: deflating, real versus nominal values
simbolos: []
alias: [deflactar, soles constantes, términos reales, valor real, valor nominal, sueldo real, poder de compra, ajuste por inflación, real terms, deflate]
preguntas: ["¿Cómo comparo un sueldo de 2015 con uno de hoy?", "El presupuesto subió 10 %. ¿Alcanza para más?"]
respuesta: "Se pasa todo a soles de un mismo año, con el índice de precios. Así la diferencia que queda es de poder de compra y no de precios."
formula: |
  $$\text{soles de hoy}=\n{1}{\text{monto}}\cdot\frac{\n{2}{I_{\text{hoy}}}}{\n{3}{I_{\text{entonces}}}}$$
  1 abajo | lo que se pagó en su momento
  2 arriba | el índice del año de referencia
  3 abajo | el del año del monto
  lee | el monto en soles de hoy es el monto por el índice de hoy, entre el índice de entonces.
figura: deflactar
calculadora: deflactar
confunde:
  - [numeros-indice, "**\"El índice dice cuántos soles cuesta la vida.\"** Es falso. Es un número sin unidad que vale 100 en una fecha elegida. Solo sirve la división entre dos fechas."]
---
## La idea
Un sueldo de 1500 soles que pasa a 1650 subió 10 %. Si los precios subieron 8 %, casi todo ese aumento se fue en pagar lo mismo de antes.

Al monto que se paga se le llama **nominal**. Pasado a soles de un mismo año es **real**, o en soles constantes.

**Tres pasos:**
1. Elige el año de referencia. Conviene el más reciente, porque el lector sabe qué se compra con esos soles.
1. Multiplica cada monto por el índice de ese año y divide entre el índice de su propio año.
1. Escribe al pie del cuadro qué índice usaste y de qué fecha.

**El crecimiento real** se calcula dividiendo, no restando:
:::anota
$$\frac{\n{1}{1.10}}{\n{2}{1.08}}-1=0.0185$$
1 arriba | lo que creció el sueldo
2 abajo | lo que crecieron los precios
:::

La resta, 10 menos 8, da 2. Se parece mientras las alzas sean chicas. Con 100 % y 80 %, la resta da 20 y la cuenta correcta, 11.

## Un ejemplo resuelto
Presupuesto inventado de un programa, en miles de soles:

| Año | Nominal | Índice | En soles de 2025 |
|:--|--:|--:|--:|
| 2021 | 500 | 100 | 600 |
| 2023 | 560 | 115 | 584 |
| 2025 | 588 | 120 | 588 |

El de 2023: $560\cdot120/115=584$.

En la primera columna el presupuesto sube siempre. En la última se ve que en 2025 alcanza para 2 % menos que en 2021: $588/600=0.98$.

## Problemas
### Bono que no pierda valor
Un bono es de 200 soles desde que el índice valía 95. Ahora vale 114. ¿De cuánto debería ser para comprar lo mismo?
:::respuesta 240 soles
Correcto.
:::
:::si 238
Sumaste los 19 puntos del índice como si fueran porcentaje. El alza es $114/95$, que es 20 %.
:::
:::si 166.7
Dividiste al revés. Los precios subieron, así que el monto debe subir.
:::
:::pista
¿Cuántas veces 95 es 114?
:::
:::solución
$200\cdot114/95=200\cdot1.2=240$.
:::
### Crecimiento real de un ingreso
El ingreso promedio subió 12 % y los precios, 5 %. ¿Cuánto subió el ingreso real?
:::respuesta 6.67 % 0.02
Correcto.
:::
:::si 7
Restaste. Queda cerca, y con alzas grandes la diferencia ya importa.
:::
:::pista
Divide 1.12 entre 1.05.
:::
:::solución
$1.12/1.05=1.0667$.
:::
### Qué se deflacta
¿Cuál de estas cifras **no** se debe deflactar?
:::opciones
- El porcentaje del ingreso que se va en alquiler :: Correcto. Los dos montos son del mismo año, así que los precios se cancelan al dividir.
- El gasto por alumno de tres años distintos :: Sí se deflacta: son soles de años distintos.
- El ahorro anual de un programa de cinco años :: Sí, salvo que ya esté escrito en soles constantes.
:::
:::pista
¿En cuál no quedan soles?
:::
:::solución
Un porcentaje, una razón o un conteo no tienen precio adentro.
:::

## Cuándo no vale
- **Para comparar ciudades en un mismo año.** El índice dice cuánto subió cada una. Para saber dónde cuesta más hace falta un índice de precios entre lugares, como el que usa la medición de [[pobreza|pobreza]].
- **Si el gasto no se parece a la canasta.** Una obra compra cemento, no pan. Se busca un índice de su sector.
- **Dos veces.** Algunas series ya vienen en soles constantes. Hay que leer el pie del cuadro.
- **Con meses de por medio.** Una encuesta de todo el año se deflacta con el índice de cada mes de entrevista.
- **Para comparar con otro país** no basta quitar la inflación: [[paridad-compra]].

## En R
```r
d <- data.frame(anio = c(2021, 2023, 2025), nominal = c(500, 560, 588), indice = c(100, 115, 120))
d$real <- d$nominal * d$indice[d$anio == 2025] / d$indice
round(d$real)                                                            # 600 584 588
1.12 / 1.05 - 1                                                          # 0.0667
```

## Para el informe
"Los montos están en soles de diciembre de 2025, ajustados con el índice de precios al consumidor de Lima Metropolitana. En esos soles, el presupuesto de 2025 es 2 % menor que el de 2021."

## Dónde leerlo
<a href="https://otexts.com/fpp2/toolbox.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 3</a>, de Hyndman y Athanasopoulos, en inglés: ajustes por calendario, población y precios antes de analizar una serie. Cómo se usan los índices de precios para esto está en el <a href="https://webapps.ilo.org/CPI/doc/ch1.pdf" target="_blank" rel="noreferrer">manual de la OIT</a>.
