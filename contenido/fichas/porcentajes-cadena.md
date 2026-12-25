---
en: successive percentage changes
simbolos: []
alias: [porcentajes sucesivos, porcentaje de porcentaje, sacar el IGV, quitar un porcentaje, porcentajes en cadena, successive percent change, subir y bajar porcentaje]
preguntas: ["Subió 20 % y bajó 20 %. ¿Quedó igual?", "¿Cómo le quito el IGV a un precio?"]
respuesta: "Un porcentaje es una multiplicación sobre la base del momento. Subir 20 % es multiplicar por 1.20. Los cambios seguidos se multiplican, no se suman."
formula: |
  $$\n{1}{1.20}\cdot\n{2}{0.80}=\n{3}{0.96}$$
  1 abajo | sube 20 %
  2 abajo | baja 20 % de lo nuevo
  3 abajo | queda 4 % menos
  lee | uno punto veinte por cero punto ochenta es cero punto noventa y seis.
figura: porcentajes-cadena
confunde:
  - [factores-decision, "Esa ficha compara dar un efecto en puntos o en porcentaje. Aquí se encadenan varios cambios seguidos."]
  - [crece-porcentaje, "Es el mismo producto repetido muchas veces con el mismo porcentaje."]
---
## La idea
Cada porcentaje esconde una pregunta: **¿de qué?** Tras una subida, el siguiente porcentaje se toma sobre un número más grande.

La manera segura es convertir cada cambio en un **factor**:

| Cambio | Factor |
|:--|--:|
| Sube 20 % | 1.20 |
| Baja 20 % | 0.80 |
| Sube 100 % | 2 |
| Baja 50 % | 0.50 |
| No cambia | 1 |

Los factores se multiplican en cualquier orden. **Para deshacer un cambio se divide** entre su factor, no se aplica el porcentaje contrario.

:::anota
$$\frac{\n{1}{118}}{\n{2}{1.18}}=\n{3}{100}$$
1 arriba | precio con IGV
2 abajo | factor de un aumento de 18 %
3 abajo | precio sin IGV
:::
Quitarle 18 % a 118 da 96.76, porque ese 18 % se calcula sobre un número mayor.

**Puntos y porcentaje no son lo mismo.** Si la pobreza pasa de 20 % a 25 %, subió 5 puntos y subió 25 %.

## Un ejemplo resuelto
Los precios subieron 5 %, 8 % y 4 % en tres años:
:::anota
$$\n{1}{1.05\cdot1.08\cdot1.04}=\n{2}{1.179}$$
1 abajo | un factor por año
2 abajo | 17.9 % en total
:::

| Cuenta | Resultado |
|:--|--:|
| Sumar los porcentajes | 17 % |
| Multiplicar los factores | 17.9 % |

Con cambios chicos y pocos, sumar casi acierta. Con cambios grandes no: subir 50 % dos veces es 125 %, no 100 %.

**Una caída cuesta más de recuperar que lo que cayó.** Si una feria pierde 50 % de sus visitantes, necesita subir 100 % para volver.

## Problemas
### Baja y recuperación
Las ventas bajan 30 % y al año siguiente suben 30 %. ¿Cuál es el cambio total?
:::respuesta -9 0 %
Correcto.
:::
:::si 0
La subida se calcula sobre un número más chico que el del comienzo.
:::
:::pista
$0.70\cdot1.30$.
:::
:::solución
$0.70\cdot1.30=0.91$: 9 % menos que al comienzo.
:::
### Precio sin impuesto
Un servicio cuesta 590 soles con un impuesto de 18 % incluido. ¿Cuánto cuesta sin el impuesto?
:::respuesta 500 0 soles
Correcto.
:::
:::si 483.8
Le quitaste 18 % a 590. El impuesto se calculó sobre el precio sin él.
:::
:::pista
¿Qué número, multiplicado por 1.18, da 590?
:::
:::solución
$590/1.18=500$. El impuesto son 90 soles, que son 18 % de 500.
:::
### Titular sobre abandono
El abandono escolar pasó de 4 % a 6 %. ¿Qué titular es correcto?
:::opciones
- "El abandono subió 2 puntos" :: Correcto. También se puede decir que subió 50 %, si se dan los dos porcentajes.
- "El abandono subió 2 %" :: Un 2 % de 4 es 0.08. Quedaría en 4.08 %.
- "El abandono subió 6 %" :: Ese es el nivel de ahora, no el cambio.
:::
:::pista
¿Se resta o se divide?
:::
:::solución
$6-4=2$ puntos. $6/4=1.5$, que es 50 % más. Los dos son ciertos y suenan muy distinto, así que se informan los dos niveles.
:::

## Cuándo no vale
- **Los factores se multiplican si los cambios van uno tras otro.** Si son de grupos distintos, se promedian según su tamaño.
- **Con un factor de cero o negativo** no hay porcentaje que tenga sentido, por ejemplo una ganancia que pasa a pérdida.
- **Una base muy chica infla el porcentaje.** De 1 a 3 casos es "200 % más".

## En R
```r
prod(1 + c(0.05, 0.08, 0.04)) - 1    # 0.17936
0.70 * 1.30 - 1                      # -0.09
590 / 1.18                           # 500
```

## Para el informe
"Los precios subieron 17.9 % en los tres años. El abandono pasó de 4 % a 6 %, dos puntos más."

## Dónde leerlo
La red global de periodismo de investigación da <a href="https://gijn.org/stories/4-tips-for-avoiding-math-errors-when-reporting/" target="_blank" rel="noreferrer">cuatro consejos sobre porcentajes y puntos</a>, con errores reales de prensa. En inglés.
