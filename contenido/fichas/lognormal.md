---
en: lognormal distribution, geometric mean
simbolos: ["ln Y", "e^m", "s"]
alias: [distribución lognormal, distribución log-normal, media geométrica, desviación multiplicativa, efectos multiplicativos]
preguntas: ["¿Qué distribución tienen los ingresos?", "¿Por qué el intervalo de mis gastos baja de cero?"]
respuesta: "Una variable es lognormal si su logaritmo es normal. Describe cantidades positivas con cola a la derecha, como ingresos y gastos, donde los efectos se multiplican."
formula: |
  $$\n{1}{\text{media}}=\n{2}{e^{m}}\cdot\n{3}{e^{s^2/2}}$$
  1 abajo | la que se usa para un total
  2 arriba | la mediana, y también la media geométrica
  3 abajo | siempre mayor que 1: la cola levanta la media
  lee | la media es la mediana, por e elevado a la mitad de la varianza del logaritmo.
figura: lognormal
confunde:
  - [log, "**\"Vuelvo del logaritmo con la exponencial y tengo la media.\"** Es falso. La exponencial del promedio de los logaritmos da la mediana. Para la media falta el factor $e^{s^2/2}$."]
  - [normal, "La normal suma y resta alrededor de la media. La lognormal multiplica y divide alrededor de la mediana."]
---
## La idea
Un aumento de sueldo casi nunca es de 100 soles para todos. Es de 5 %. Cuando los efectos multiplican en lugar de sumar, el resultado tiene cola a la derecha. Su logaritmo, en cambio, suma, y se acerca a una [[normal]].

Se llama $m$ a la media de los logaritmos y $s$ a su desviación. De vuelta en soles:

- $e^m$ es la **mediana**. También se llama media geométrica.
- $e^s$ es la **desviación multiplicativa**. No se suma: se multiplica y se divide.

:::anota
$$\text{95 \% central: de }\ \n{1}{\frac{\text{mediana}}{(e^{s})^{1.96}}}\ \text{ a }\ \n{2}{\text{mediana}\cdot(e^{s})^{1.96}}$$
1 abajo | dividir nunca da menos que cero
2 abajo | hacia arriba se estira más
:::

Es una forma de resumir que cuenta la asimetría sin decir una palabra más. Con la media y la desviación comunes, un tramo de "media menos dos desviaciones" puede dar gastos negativos.

La media queda por encima de la mediana porque la exponencial estira más los valores altos que los bajos.

## Un ejemplo resuelto
En una ciudad, el ingreso tiene mediana 1200 soles, y el logaritmo tiene desviación $s=0.7$.
:::anota
$$\text{media}=1200\cdot\n{1}{e^{0.7^2/2}}=1200\cdot1.278=1533$$
1 abajo | la mitad de la varianza del logaritmo
:::

| | Desde | Hasta |
|:--|--:|--:|
| 95 % central, con la lognormal | 304 | 4732 |
| Media menos y más 1.96 desviaciones | −856 | 3923 |

La segunda fila tiene ingresos negativos y se queda corta por arriba. La primera describe a la gente de esa ciudad.

Con $s$ también se sabe el [[gini|Gini]]: vale $2\Phi(s/\sqrt2)-1$. Con $0.7$ da 0.38.

## Problemas
### Media desde la mediana
El gasto en salud es lognormal, con mediana 800 soles y $s=0.5$. ¿Cuál es la media?
:::respuesta 906.5 1
Correcto.
:::
:::si 800
Esa es la mediana. La cola levanta la media.
:::
:::si 1027
Te faltó la mitad: el exponente es $s^2/2$, no $s^2$.
:::
:::si 1319
Usaste $e^{s}$, que es la desviación multiplicativa.
:::
:::pista
$e^{0.125}=1.133$.
:::
:::solución
$800\cdot e^{0.5^2/2}=800\cdot1.133=906.5$ soles.
:::
### Media geométrica
Tres hogares gastan 2, 4 y 32 soles en pasajes. ¿Cuál es la media geométrica?
:::respuesta 6.35
Correcto.
:::
:::si 12.67
Esa es la media común.
:::
:::si 85.33
Dividiste el producto entre 3. Va la raíz cúbica.
:::
:::pista
Multiplica los tres y saca la raíz cúbica.
:::
:::solución
$\sqrt[3]{2\cdot4\cdot32}=\sqrt[3]{256}=6.35$. Es la exponencial del promedio de los logaritmos.
:::
### Predicción en logaritmos
Un modelo predice el logaritmo del ingreso. Para un hogar da 7.0. Un informe dice: "el ingreso promedio de hogares así es $e^{7}=1097$ soles". ¿Qué está mal?
:::opciones
- 1097 es la mediana de esos hogares, no el promedio :: Correcto, si los residuos son normales. Para el promedio falta multiplicar por $e^{s^2/2}$, con $s$ la desviación de los residuos.
- Falta tomar el logaritmo otra vez :: La exponencial es lo que deshace el logaritmo.
- Nada: la exponencial deshace el logaritmo :: Deshace el de un número. El promedio de los logaritmos no es el logaritmo del promedio.
:::
:::pista
¿Qué representa $e^m$ en una lognormal?
:::
:::solución
$e^{7}$ es la mediana. Si se usa como promedio y se multiplica por el número de hogares, el total sale por debajo. Con $s=0.7$, faltaría 22 %.
:::

## Cuándo no vale
- **Si hay ceros,** el logaritmo no existe. Un gasto con muchos ceros se separa en dos preguntas: si gasta y cuánto gasta.
- **En lo más alto de los ingresos.** Los muy ricos superan lo que dice la lognormal.
- **La fórmula de la media depende de que el logaritmo sea normal.** Para la media de una encuesta, calcula la media ponderada común.
- **Un histograma con cola a la derecha no prueba** que sea lognormal. Hay otras formas parecidas: revisa el logaritmo con un [[ajuste-distribucion|gráfico de cuantiles]].
- **Con unos pocos valores enormes** la cola puede ser más larga: [[cola-larga]].

## En R
```r
m <- log(1200); s <- 0.7
exp(m + s^2 / 2)                       # 1533
exp(m + c(-1.96, 1.96) * s)            # 304 y 4732
media <- exp(m + s^2 / 2); de <- media * sqrt(exp(s^2) - 1)
media + c(-1.96, 1.96) * de            # -856 y 3923
exp(mean(log(c(2, 4, 32))))            # 6.35
2 * pnorm(s / sqrt(2)) - 1             # 0.38
```

## Para el informe
"El ingreso mediano fue de 1200 soles y el promedio, de 1533. El 95 % central de los hogares está entre 304 y 4732 soles."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3136454" target="_blank" rel="noreferrer">Limpert y Stahel (2011)</a>, en inglés y de acceso libre: por qué "media más y menos desviación" describe mal los datos asimétricos y cómo usar la desviación multiplicativa.
