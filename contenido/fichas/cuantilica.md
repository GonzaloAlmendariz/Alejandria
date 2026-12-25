---
en: quantile regression
simbolos: ["Q_τ(Y|x)"]
alias: [regresión cuantílica, regresión por cuantiles, regresión de la mediana, regresión mediana, efecto por percentiles]
preguntas: ["¿El programa ayudó más a los de abajo o a los de arriba?", "¿Se puede hacer una regresión para la mediana?"]
respuesta: "La regresión usual sigue el promedio. Esta sigue la mediana o cualquier percentil, y muestra si algo se asocia distinto con los valores bajos y con los altos."
formula: |
  $$\n{1}{Q_\tau(Y\mid x)}=\n{2}{\alpha_\tau}+\n{3}{\beta_\tau}x$$
  1 arriba | el valor que deja debajo a una parte $\tau$
  2 abajo | cada percentil tiene su recta
  3 arriba | y su pendiente
  lee | el cuantil tau de Y para un x dado es alfa tau más beta tau por x.
figura: cuantilica
confunde:
  - [cuantiles, "**\"Es una regresión solo con las personas de más abajo.\"** Es falso. Usa a todas. Partir la muestra según el resultado y hacer una regresión en cada parte da números equivocados."]
  - [efectos-grupo, "El efecto en el percentil 10 compara el percentil 10 de dos grupos. No es el efecto en las personas que estaban ahí: pudieron cambiar de lugar."]
---
## La idea
Entre los hogares de más ingreso, el gasto promedio es mayor, y también varía más. Una sola recta no cuenta esa segunda parte. Con una para el percentil 10, otra para la mediana y otra para el 90 se ve cómo se abre el abanico.

**Cómo se calcula.** El promedio es el número que hace menor la suma de errores al cuadrado. Los percentiles salen de otro castigo, que no trata igual a los dos lados:
:::anota
$$\text{castigo}=\begin{cases}\n{1}{\tau}\,(y-q)&\text{si }y\ge q\\ \n{2}{(1-\tau)}\,(q-y)&\text{si }y<q\end{cases}$$
1 arriba | quedarse corto
2 abajo | pasarse
:::

Con $\tau=0.9$, quedarse corto cuesta nueve veces más que pasarse. La línea sube hasta dejar cerca del 90 % de los puntos debajo. Con $\tau=0.5$ los dos lados cuestan igual y sale la mediana.

**Ventajas.** Un ingreso enorme casi no mueve la recta de la mediana. Y si se cambia a logaritmos, los percentiles pasan sin problema: la mediana del logaritmo es el logaritmo de la mediana. Con el promedio no ocurre.

## Un ejemplo resuelto
Gasto en alimentos según el ingreso mensual, con datos inventados:

| Percentil | Recta | Con 1000 soles | Con 3000 soles |
|:--|:--|--:|--:|
| 10 | $100+0.20x$ | 300 | 700 |
| 50 | $150+0.40x$ | 550 | 1350 |
| 90 | $200+0.60x$ | 800 | 2000 |

Con 1000 soles, el 80 % del centro gasta entre 300 y 800. Con 3000, entre 700 y 2000: la distancia pasa de 500 a 1300.

Por cada sol más de ingreso, el percentil 10 sube 0.20 y el 90, 0.60. Una regresión del promedio habría dicho cerca de 0.40 para todos.

## Problemas
### Castigo de un error
Con $\tau=0.9$, la línea predice 40 y el valor es 50. ¿Cuánto suma ese caso al castigo?
:::respuesta 9
Correcto.
:::
:::si 1
Ese sería el castigo por pasarse en 10.
:::
:::si 10
Falta multiplicar por $\tau$.
:::
:::pista
La línea se quedó corta en 10.
:::
:::solución
$0.9\cdot10=9$. Si el valor hubiera sido 30, serían $0.1\cdot10=1$.
:::
### Apertura del abanico
La recta del percentil 10 es $100+0.2x$ y la del 90, $200+0.9x$. ¿A qué distancia están con $x=1000$?
:::respuesta 800
Correcto.
:::
:::si 700
Faltan los 100 de diferencia entre los interceptos.
:::
:::si 1100
Ese es el percentil 90. Falta restar el 10.
:::
:::pista
1100 y 300.
:::
:::solución
$(200+900)-(100+200)=800$. Ahí está el 80 % del centro.
:::
### Efecto en el percentil 10
En un experimento, el percentil 10 del ingreso sube 5 soles y el 90, 150. Un titular dice: "a los más pobres el programa les dio 5 soles". ¿Es correcto?
:::opciones
- No necesariamente: compara el percentil 10 de cada grupo, no a las mismas personas :: Correcto. Alguien muy pobre pudo subir mucho y otra persona ocupar su lugar en el percentil 10.
- Sí, porque el percentil 10 son los más pobres :: Son los de menor ingreso después del programa, en cada grupo por separado.
- No, porque falta el promedio :: El promedio no lo resolvería.
:::
:::pista
¿El percentil 10 de los dos grupos está formado por el mismo tipo de personas?
:::
:::solución
Lo correcto es "la distribución del ingreso se abrió: subió más arriba que abajo". Para saber qué les pasó a los más pobres se los identifica **antes** del programa y se calcula su efecto.
:::

## Cuándo no vale
- **En los extremos hay pocos casos.** El percentil 99 con 300 personas depende de tres.
- **Las rectas se pueden cruzar,** lo que es imposible. Avisa de pocos datos o de una forma equivocada.
- **Para un presupuesto** se necesita el promedio: los percentiles no suman el total.
- **Con pesos y conglomerados,** se usan los pesos y pesos replicados para el error.

## En R
```r
castigo <- function(q, y, tau) sum(ifelse(y >= q, tau * (y - q), (1 - tau) * (q - y)))
y <- 1:99
optimize(castigo, c(0, 100), y = y, tau = 0.9)$minimum      # cerca de 90
# con el paquete quantreg
coef(quantreg::rq(dist ~ speed, tau = c(0.1, 0.5, 0.9), data = cars))["speed", ]   # 2.75 3.40 4.71
```

## Para el informe
"Entre los hogares con mayor ingreso, el gasto en alimentos es más alto y también más desigual. El 80 % del centro gasta entre 300 y 800 soles si gana 1000, y entre 700 y 2000 si gana 3000."

## Dónde leerlo
<a href="https://stat.ethz.ch/CRAN/web/packages/quantreg/vignettes/rq.pdf" target="_blank" rel="noreferrer">Quantile Regression in R</a>, de Roger Koenker, en inglés: la guía del paquete, con ejemplos de gasto en alimentos.
