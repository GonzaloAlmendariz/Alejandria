---
en: present value, discounting
simbolos: [VP, r, t, F]
alias: [valor presente, valor actual, valor presente neto, tasa de descuento, tasa social de descuento, TSD, descuento, present value, costo anual equivalente]
preguntas: ["¿Cuánto vale hoy un beneficio que llega en diez años?", "¿Cómo comparo un gasto de ahora con ahorros futuros?"]
respuesta: "Es lo que vale hoy un dinero que llegará después. Sirve para sumar costos y beneficios que ocurren en años distintos."
formula: |
  $$\text{VP}=\frac{\n{1}{F}}{(1+\n{2}{r})^{\n{3}{t}}}$$
  1 arriba | lo que llegará
  2 abajo | la tasa de descuento de un año
  3 arriba | los años que faltan
  lee | el monto futuro, dividido entre uno más la tasa, tantas veces como años falten.
figura: valor-presente
confunde:
  - [log, "**\"Descontar es quitar la inflación.\"** Es falso. La inflación se quita antes, al poner todos los montos en soles del mismo año. Descontar refleja que se prefiere tener algo ahora, y que ese dinero pudo rendir en otro uso."]
---
## La idea
Un programa cuesta 100 soles hoy y ahorra 100 soles dentro de diez años. No se recupera lo gastado: esos 100 soles, invertidos hoy al 8 %, serían 216 en diez años.

**Descontar** (*discounting*) hace el camino inverso. Dice cuánto habría que tener hoy para llegar a ese monto:
:::anota
$$\frac{\n{1}{100}}{\n{2}{1.08^{10}}}=\n{3}{46.3}$$
1 arriba | lo que se ahorrará en el año 10
2 abajo | 1.08 multiplicado por sí mismo diez veces
3 arriba | lo que eso vale hoy
:::

- $F$ | **El monto futuro,** en soles de hoy. |
- $r$ | **La tasa de descuento.** Con 8 %, $r=0.08$. |
- $t$ | **Los años que faltan.** Lo que se paga hoy tiene $t=0$ y no cambia. |

**Un monto igual cada año.** Si se recibe $F$ al final de cada año durante $n$ años, no hace falta descontar uno por uno:
:::anota
$$\text{VP}=\n{1}{F}\cdot\frac{1-\n{2}{(1+r)^{-n}}}{r}$$
1 abajo | lo que llega cada año
2 arriba | lo que falta descontar al final del último año
:::

### La tasa en el Perú
El anexo de parámetros de evaluación social del sistema de inversión pública (Invierte.pe) fija una **tasa social de descuento de 8 %** para los primeros 20 años. Para los flujos más lejanos fija tasas menores: 5.5 % entre los años 21 y 49, y 4 % entre el 50 y el 74, por ejemplo. La copia que se leyó no lleva fecha y el ministerio actualizó ese anexo en marzo de 2024, así que hay que confirmar la cifra antes de usarla en un encargo.

## Un ejemplo resuelto
Una municipalidad gasta 1 000 000 de soles en iluminación y ahorra 250 000 al año durante cinco años. La suma simple dice que gana 250 000. Con una tasa de 8 %:

| Año | Ahorro | Dividido entre | Vale hoy |
|---|---|---|---|
| 1 | 250 000 | 1.080 | 231 481 |
| 2 | 250 000 | 1.166 | 214 335 |
| 3 | 250 000 | 1.260 | 198 458 |
| 4 | 250 000 | 1.360 | 183 757 |
| 5 | 250 000 | 1.469 | 170 146 |

La suma es 998 178 soles, un poco menos que lo gastado. Con una tasa de 5 % la suma sería 1 082 369 y el proyecto sí convendría. Por eso el informe muestra el resultado con más de una tasa.

## Problemas
### Valor de un monto futuro
Un ahorro de 1000 soles llegará en 3 años. La tasa es 10 %. ¿Cuánto vale hoy? Redondea a soles.
:::respuesta 751
Correcto.
:::
:::si 700
Restaste 10 % de 1000 tres veces. Cada año se descuenta sobre lo que queda, dividiendo entre 1.1.
:::
:::si 1331
Multiplicaste. Eso es lo que 1000 soles de hoy serán en 3 años.
:::
:::si 909
Ese es el valor si llegara en un año.
:::
:::pista
$1000/1.1^3$.
:::
:::solución
$1.1^3=1.331$ y $1000/1.331=751.3$ soles.
:::
### Ahorro igual cada año
Un equipo ahorra 100 soles al final de cada año durante 4 años. La tasa es 8 %. ¿Cuánto valen hoy todos los ahorros juntos? Redondea a soles.
:::respuesta 331
Correcto.
:::
:::si 400
Esa es la suma sin descontar.
:::
:::si 294
Descontaste los 400 como si todos llegaran en el año 4.
:::
:::pista
$100\cdot(1-1.08^{-4})/0.08$.
:::
:::solución
$1.08^{-4}=0.735$. Entonces $100\cdot0.265/0.08=331.2$ soles. Es menos que 400 y más que 294, porque los primeros ahorros llegan pronto.
:::
### Soles de distintos años
Los costos están en soles de 2022 y los ahorros previstos, en soles de 2026. ¿Qué se hace primero?
:::opciones
- Pasar todo a soles del mismo año con un índice de precios, y después descontar :: Correcto. Son dos ajustes distintos, y la tasa de 8 % es real: supone que la inflación ya se quitó.
- Descontar con una tasa más alta que incluya la inflación, sin convertir nada :: Se puede trabajar con tasas nominales, pero solo si todos los flujos están en soles corrientes de cada año. Aquí están mezclados.
- Nada, porque descontar ya corrige la inflación :: Son cosas distintas. Sin inflación también se descuenta.
:::
:::pista
¿Un sol de 2022 compraba lo mismo que uno de 2026?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La tasa cambia la conclusión.** Una tasa alta favorece lo que da frutos pronto. Un programa para niños de tres años sale perjudicado frente a uno para adultos.
- **No se descuenta lo que no se valora en dinero sin decirlo.** Descontar vidas o años de escuela es una decisión que se discute y se informa.
- **Si dos alternativas duran distinto,** sus valores presentes no se comparan directamente. Se pasa cada una a un costo igual por año.
- **Primero la inflación, después el descuento.** Montos de años distintos se pasan a [[deflactar|soles de un mismo año]] y se descuentan con una tasa real.

## En R
```r
vp <- function(flujo, r, t = seq_along(flujo)) sum(flujo / (1 + r)^t)
vp(rep(250000, 5), 0.08)          # 998 178
vp(rep(250000, 5), 0.05)          # 1 082 369
vp(1000, 0.10, t = 3)             # 751
```

## Para el informe
:::anota
"Los ahorros de cinco años equivalen a 998 178 soles de hoy, {1:con la tasa social de descuento de 8 %}. {2:Con 5 % serían 1 082 369}."
1 arriba | la tasa siempre se dice
2 abajo | quien lee ve si la conclusión depende de ella
:::

## Dónde leerlo
- MEF, <a href="https://documentosexternos.cepal.org/server/api/core/bitstreams/5c6f7df3-2585-4a82-b4ab-1e177bd740f1/content" target="_blank" rel="noreferrer">Anexo 11, Parámetros de evaluación social</a>, en una copia de la CEPAL sin fecha. La versión vigente está en <a href="https://www.mef.gob.pe/es/metodologias/parametros-de-evaluacion-social?id=3070" target="_blank" rel="noreferrer">la página del ministerio</a>.
- MEF, 2018, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/parametros_evaluacion_social/Tasa_Social_Descuento_Largo_Plazo.pdf" target="_blank" rel="noreferrer">Tasa social de descuento de largo plazo</a>, con el estudio de donde salen los tramos.
