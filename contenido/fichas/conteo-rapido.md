---
en: quick count, parallel vote tabulation
simbolos: [m, S_b]
alias: [conteo rápido, boca de urna, simulacro de votación, actas, mesas de sufragio, exit poll, quick count, parallel vote tabulation]
preguntas: ["¿Cómo se sabe el resultado con unas cuantas actas?", "¿Por qué falla una boca de urna?", "¿Cuántas mesas hacen falta?"]
respuesta: "Es sortear mesas de votación y sumar sus actas ya contadas. Usa votos reales, así que su error viene casi solo del sorteo de mesas."
formula: |
  $$M=1.96\,\frac{\n{1}{S_b}}{\sqrt{\n{2}{m}}}$$
  1 arriba | cuánto cambia el resultado de una mesa a otra
  2 abajo | cuántas mesas sorteaste, no cuántos votos
  lee | el margen: cerca de dos veces lo que difieren las mesas, dividido entre la raíz de cuántas son.
figura: conteo-rapido
confunde:
  - [conglomerados, "**\"Con 200 000 votos contados el margen es casi cero.\"** Es falso. Los votos de una mesa vienen del mismo barrio y se parecen. Lo que se sorteó son mesas. Es una muestra por conglomerados que se cuentan completos."]
---
## La idea
El día de una elección circulan tres cifras, y cada una tiene un punto débil distinto:

| | Qué recoge | Cuándo sale | De qué puede fallar |
|:--|:--|:--|:--|
| **Simulacro** | Un voto de práctica, días antes | Antes de la elección | La gente cambia de idea |
| **Boca de urna** | Lo que la persona dice que votó | Al cerrar las mesas | Quién acepta contestar y si dice la verdad |
| **Conteo rápido** | Las actas de mesas sorteadas | Horas después | El sorteo y las actas que faltan |

Solo la última usa votos contados. **La unidad es la mesa.** Si las mesas difieren mucho entre sí, hacen falta muchas.

**Para bajar el error** se agrupan las mesas antes de sortear, por región y por zona urbana o rural. Así, lo que difiere una región de otra ya no cuenta.

**Las actas que faltan no son cualquiera.** Las de zonas alejadas llegan más tarde. Quien informa con las primeras describe las ciudades.

## Un ejemplo resuelto
Son datos inventados. Se sortean 1000 mesas de unos 200 votos. El porcentaje de una opción cambia mucho entre mesas: su desviación es de 17 puntos.
:::anota
$$1.96\cdot\frac{17}{\n{1}{\sqrt{1000}}}=\n{2}{1.05}\ \text{puntos}$$
1 abajo | mesas
2 arriba | el margen correcto
:::
Contando los 200 000 votos como si fueran independientes saldría $98/\sqrt{200\,000}=0.22$, cinco veces menos.

**Con las mesas agrupadas por zona,** la desviación dentro de cada grupo baja a 10 puntos y el margen, a 0.62.

**Un caso real.** En la segunda vuelta de 2021 en el Perú, Ipsos dio 50.3 % a Fujimori en su boca de urna y 49.8 % en su conteo rápido. Con todas las actas procesadas, la ONPE marcaba 49.8 %. La boca de urna se equivocó por medio punto, muy poco para una encuesta. Bastó para señalar a otra persona como ganadora.

## Problemas
### Margen de un conteo
Se sortean 625 mesas de unos 400 votos cada una. El porcentaje de una opción tiene una desviación de 15 puntos entre mesas. ¿Cuál es el margen, en puntos?
:::respuesta 1.176 0.005 puntos
Correcto.
:::
:::si 0.196 vecinos
Usaste los 250 000 votos como si se hubieran sorteado uno por uno.
:::
:::si 29.4
Ese es el margen con una sola mesa. Falta dividir entre la raíz de 625.
:::
:::pista
$\sqrt{625}=25$.
:::
:::solución
$$1.96\cdot\frac{15}{25}=1.176$$
:::
### Actas pendientes
Son las 8 de la noche. Llegó el 75 % de las actas de tu muestra, y casi todas las que faltan son rurales. La ventaja es de 2 puntos y el margen, de 1. ¿Qué haces?
:::opciones
- Esperar, o informar aclarando que falta sobre todo la zona rural :: Correcto. El margen de 1 supone que lo que falta se parece a lo que llegó.
- Dar por ganadora a la primera opción :: El margen no cubre un cuarto de la muestra que vota distinto.
- Reemplazar las actas que faltan por otras de la ciudad :: El conteo quedaría completo y más inclinado hacia la ciudad.
:::
:::pista
¿A quiénes describe el 75 % que ya tienes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Con una ventaja menor que el margen,** el conteo rápido tampoco dice quién ganó. Hay que esperar el resultado oficial.
- **Supone que las actas sorteadas están bien contadas.** Detecta una suma alterada después, y no un problema dentro de la mesa. Para eso van observadores.
- **La fórmula corta supone mesas de tamaño parecido.** Si varían mucho, se usa la [[razon|razón]] entre votos de la opción y votos totales.
- **La boca de urna no tiene un margen confiable** cuando mucha gente se niega a contestar.

## En R
```r
margen <- function(s, m) 1.96 * s / sqrt(m)
round(margen(c(17, 10), 1000), 2)          # 1.05 0.62
round(98 / sqrt(200000), 2)                # 0.22, el que no se debe usar
margen(15, 625)                            # 1.176
```

## Para el informe
:::anota
"Conteo rápido de {1:1000 mesas sorteadas por región y zona}, con {2:el 98 % de las actas recibidas}. Margen de ±0.6 puntos, con 95 % de confianza."
1 arriba | la unidad del sorteo
2 abajo | cuánto falta por llegar
:::

## Dónde leerlo
- <a href="https://ndi.org/node/24419" target="_blank" rel="noreferrer">Instituto Nacional Demócrata (NDI), principios estadísticos del conteo rápido</a>, abierto y en inglés. Explica el sorteo de mesas y las actas que faltan, con un ejemplo peruano de 2001.
- <a href="https://www.ipsos.com/sites/default/files/ct/news/documents/2021-06/Comparativo%20CR%2BONPE%20100%25_V3.pdf" target="_blank" rel="noreferrer">Ipsos (2021)</a>, la comparación de sus tres mediciones con la ONPE. En ese momento quedaban 603 actas en revisión.
