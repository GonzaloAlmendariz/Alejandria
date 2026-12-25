---
en: effect size, Cohen's d
simbolos: ["d", "g"]
alias: [tamaño del efecto, d de Cohen, g de Hedges, diferencia estandarizada, diferencia de medias estandarizada, probabilidad de superioridad, efecto en desviaciones]
preguntas: ["¿Un efecto de 0.3 desviaciones es grande?", "¿Cómo comparo efectos de dos pruebas distintas?"]
respuesta: "El tamaño del efecto estandarizado mide una diferencia en desviaciones estándar. Permite comparar estudios con escalas distintas, y no dice por sí solo si la diferencia importa."
formula: |
  $$d=\frac{\n{1}{\bar y_1-\bar y_2}}{\n{2}{s}}$$
  1 arriba | la diferencia, en la unidad original
  2 abajo | la desviación de las personas, no el error estándar
  lee | d es la diferencia de los promedios, entre la desviación estándar.
figura: tamano-efecto
confunde:
  - [valor-p, "**\"El valor p es muy chico, así que el efecto es grande.\"** Es falso. El valor p mezcla el tamaño del efecto con el de la muestra. Con 50 000 casos, 0.02 desviaciones ya sale significativo."]
  - [emd, "El efecto mínimo detectable es el que la muestra puede ver. El tamaño del efecto es el que se observó."]
---
## La idea
"Subió 5 puntos" no se entiende si no se sabe cómo es la prueba. Dividir entre la desviación estándar da una medida sin unidades: cuánto se corren los dos grupos, en comparación con cuánto varían las personas.

El mismo $d$ se puede decir de otra manera, más fácil de explicar a un cliente. Si se toma una persona de cada grupo al azar, la **probabilidad de superioridad** dice con qué frecuencia gana la del grupo 1:
:::anota
$$P=\Phi\!\left(\frac d{\n{1}{\sqrt2}}\right)$$
1 abajo | la resta de dos personas varía $\sqrt2$ veces más
:::

| $d$ | Gana la del grupo 1 | Del grupo 1 sobre la media del 2 |
|--:|--:|--:|
| 0 | 50 % | 50 % |
| 0.2 | 56 % | 58 % |
| 0.5 | 64 % | 69 % |
| 0.8 | 71 % | 79 % |

Las palabras "chico", "mediano" y "grande" para 0.2, 0.5 y 0.8 las propuso Jacob Cohen para cuando no se sabe nada más. No son un criterio de importancia. En educación, 0.2 en una prueba nacional es mucho. En una medición de laboratorio, 0.8 puede ser poco.

**Qué desviación usar.** La conjunta de los dos grupos, si varían parecido. En una evaluación, la del grupo de comparación, porque el programa también puede cambiar la variación. Se dice cuál fue.

Con menos de 20 casos por grupo, $d$ queda un poco inflado. Se corrige al multiplicar por $1-3/(4\nu-1)$, con $\nu=n_1+n_2-2$. El resultado se llama $g$ de Hedges.

## Un ejemplo resuelto
Un programa sube el puntaje 5 puntos. La desviación conjunta es 12.6.
:::anota
$$d=\frac{5}{\n{1}{12.6}}=0.40$$
1 abajo | cuánto difieren las personas entre sí
:::

La probabilidad de superioridad es $\Phi(0.40/1.41)=0.61$. Para el informe: "si se compara a una persona con programa y otra sin él, la primera tiene mejor puntaje 61 de cada 100 veces".

## Problemas
### Diferencia estandarizada
Un programa sube 6 puntos una prueba cuya desviación es 20. ¿Cuánto vale $d$?
:::respuesta 0.3
Correcto.
:::
:::si 3.33
Dividiste al revés.
:::
:::si 6
Esa es la diferencia en puntos.
:::
:::pista
La diferencia, entre la desviación.
:::
:::solución
$6/20=0.3$ desviaciones estándar.
:::
### De la t al tamaño del efecto
Un artículo informa solo $t=2.5$, con 50 personas por grupo. ¿Cuánto vale $d$?
:::respuesta 0.5
Correcto.
:::
:::si 2.5
Ese número crece con la muestra. Falta quitarle el tamaño.
:::
:::si 0.35
Dividiste entre $\sqrt{50}$. Son dos grupos: va $\sqrt{2/50}$.
:::
:::pista
$t=d/\sqrt{2/n}$, con $n$ por grupo.
:::
:::solución
$2.5\cdot\sqrt{2/50}=0.5$. Es la manera de recuperar $d$ de un artículo que no lo da.
:::
### Efecto pequeño
Un mensaje de texto que cuesta 0.05 soles por persona sube 0.05 desviaciones la asistencia a la posta. ¿Qué se concluye?
:::opciones
- Que puede valer la pena: es muy barato y llega a millones :: Correcto. La importancia sale de comparar el efecto con su costo y con las alternativas.
- Que no sirve, porque es menor que 0.2 :: Ese corte es una costumbre, no un criterio.
- Que falta más muestra para que el efecto sea mayor :: Más muestra estima mejor el efecto. No lo agranda.
:::
:::pista
¿Cuánto costaría lograr lo mismo de otra manera?
:::
:::solución
Una diferencia chica por persona, a muy bajo costo y en mucha gente, puede rendir más que un programa de 0.4 que cuesta mil veces más.
:::

## Cuándo no vale
- **Si la unidad ya se entiende,** úsala: soles, kilos o días dicen más que desviaciones.
- **Depende de quiénes están en la muestra.** Con alumnos parecidos entre sí, la desviación es menor y el mismo cambio en puntos da un $d$ mayor.
- **Con mediciones antes y después,** hay un $d$ que divide entre la desviación de los cambios. Es mayor y no se compara con el de dos grupos.
- **Una medición imprecisa lo achica,** porque agranda la desviación.
- **El coeficiente estandarizado de una regresión** tiene el mismo problema de unidades: [[coeficiente-estandarizado]].

## En R
```r
sp <- sqrt((39 * 10^2 + 59 * 14^2) / 98)     # 12.56
d <- 5 / sp                                  # 0.398
c(d, pnorm(d / sqrt(2)), pnorm(d))           # 0.40 0.61 0.65
d * (1 - 3 / (4 * 98 - 1))                   # 0.395, g de Hedges
2.5 * sqrt(2 / 50)                           # 0.5
```

## Para el informe
"El programa subió el puntaje 5 puntos, 0.40 desviaciones estándar. Equivale a que una persona con programa supere a una sin él en 61 de cada 100 comparaciones al azar."

## Dónde leerlo
<a href="https://lakens.github.io/statistical_inferences/06-effectsize.html" target="_blank" rel="noreferrer">Improving Your Statistical Inferences</a>, de Daniël Lakens, capítulo 6, en inglés: qué es un tamaño de efecto y por qué los cortes fijos no sirven.
