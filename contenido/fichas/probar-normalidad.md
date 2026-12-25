---
en: against testing for normality
simbolos: []
alias: [prueba de normalidad antes de comparar, test de normalidad, Shapiro-Wilk antes de la t, normality testing, verificar normalidad, asimetría y curtosis]
preguntas: ["¿Tengo que probar la normalidad antes de la prueba t?", "La prueba de Shapiro salió significativa. ¿Ya no puedo usar promedios?"]
respuesta: "Con pocos casos, la prueba de normalidad no ve el problema. Con muchos, lo ve cuando ya no importa. Es mejor mirar los datos y elegir antes."
formula: |
  $$\n{1}{1.4}\;\to\;\n{2}{6.5}$$
  1 arriba | lo que se nota la inclinación con 50 casos
  2 abajo | con 1000, cuando ya no hace daño
  lee | de uno punto cuatro a seis punto cinco errores estándar.
figura: probar-normalidad
confunde:
  - [limite-central, "**\"Los datos tienen que ser normales.\"** Para comparar promedios, lo que debe parecerse a una campana es el promedio, no los datos. Con más casos, eso mejora solo."]
  - [ajuste-distribucion, "Esa ficha enseña a mirar si una curva describe los datos. Sirve cuando la curva misma es lo que interesa."]
---
## La idea
Una costumbre muy repetida: primero se prueba si los datos son normales. Si lo son, prueba t. Si no, una prueba por rangos. **Suena prudente y funciona al revés de lo que se quiere.**

- **Con pocos casos,** la prueba casi nunca encuentra nada. Justo ahí una distribución rara sí puede dañar la comparación.
- **Con muchos casos,** encuentra cualquier detalle. Justo ahí ya no importa, porque el promedio se comporta como una campana aunque los datos no.

**Ningún dato real es exactamente normal.** Con suficientes casos, la prueba siempre lo dirá. No informa nada que no se supiera.

**Qué hacer en su lugar:**
1. Dibujar los datos. Se busca una inclinación fuerte, valores enormes o dos montañas.
2. Elegir la prueba en el plan, por la pregunta: ¿interesa el promedio o el orden?
3. Con pocos casos y datos muy inclinados, usar [[permutacion]] o logaritmos.

## Un ejemplo resuelto
Unos gastos están algo inclinados: su asimetría es 0.5. En una campana es 0. Son datos inventados.

La asimetría de una muestra tiene un error estándar cercano a $\sqrt{6/n}$. La del promedio es la de los datos entre $\sqrt n$:

| Casos | Se nota en los datos | Asimetría del promedio |
|--:|--:|--:|
| 20 | 0.9 errores | 0.11 |
| 50 | 1.4 errores | 0.07 |
| 200 | 2.9 errores | 0.04 |
| 1000 | 6.5 errores | 0.02 |

:::anota
$$\n{1}{\frac{0.5}{\sqrt{6/1000}}}=6.5\qquad\n{2}{\frac{0.5}{\sqrt{1000}}}=0.02$$
1 arriba | la prueba lo grita
2 abajo | el promedio ya es una campana
:::

**A más casos, más alarma y menos daño.** La prueba avisa en el momento equivocado.

## Problemas
### Cuánto se nota
Unos datos tienen asimetría de 0.6. Con 150 casos, ¿a cuántos errores estándar de cero está?
:::respuesta 3 0.02
Correcto. Una prueba al 5 % rechazaría la normalidad.
:::
:::si 0.2
Ese es el error estándar: $\sqrt{6/150}$.
:::
:::si 7.35
Falta el 6: el error estándar es $\sqrt{6/n}$, no $\sqrt{1/n}$.
:::
:::pista
$\sqrt{6/150}=0.2$.
:::
:::solución
$0.6/0.2=3$.
:::
### Asimetría del promedio
Los mismos datos tienen asimetría de 0.6 y 144 casos. ¿Cuál es la asimetría de su promedio?
:::respuesta 0.05 0.001
Correcto. Es casi una campana.
:::
:::si 0.6
Esa es la de los datos. La del promedio baja con la raíz de los casos.
:::
:::si 0.0042
Dividiste entre 144. Se divide entre su raíz, 12.
:::
:::pista
$0.6/\sqrt{144}$.
:::
:::solución
$0.6/12=0.05$.
:::
### Shapiro con 5000 casos
Con 5000 hogares, la prueba de Shapiro da $p<0.001$ para el gasto. Se quiere comparar el gasto promedio de dos regiones. ¿Qué se hace?
:::opciones
- Comparar los promedios, con la versión de Welch :: Correcto. Con 5000 hogares el promedio se comporta bien.
- Cambiar a Mann-Whitney :: Responde otra pregunta. El promedio es lo que sirve para calcular un total.
- Quitar los gastos altos hasta que sea normal :: Borra a hogares reales para darle gusto a una prueba.
:::
:::pista
¿Qué debe ser normal, los datos o el promedio?
:::
:::solución
Si unos pocos gastos enormes mandan en el promedio, se informa también la [[cuantiles|mediana]].
:::

## Cuándo no vale
- **Si la curva misma es el resultado,** por ejemplo para poner límites a partir de una campana, sí hace falta comprobarla.
- **Con distribuciones de cola muy pesada,** como ingresos muy altos, ni mil casos bastan para que el promedio se porte bien.
- **En modelos,** lo que se mira son los residuos, y su forma es lo último en importancia. Antes van la independencia y la variación pareja.
- **Hay quien recomienda ir siempre por rangos.** Es razonable si lo que importa es quién supera a quién, y no cuánto suma todo.

## En R
```r
n <- c(20, 50, 200, 1000)
round(0.5 / sqrt(6 / n), 1)       # 0.9 1.4 2.9 6.5
round(0.5 / sqrt(n), 2)           # 0.11 0.07 0.04 0.02
# hist(gasto); qqnorm(gasto); qqline(gasto)
```

## Para el informe
"El gasto está inclinado hacia valores altos. Con 5000 hogares, eso no afecta la comparación de promedios, y se presenta también la mediana."

## Dónde leerlo
Frumento reúne los argumentos en <a href="https://arxiv.org/pdf/2302.11536" target="_blank" rel="noreferrer">un artículo contra las pruebas de normalidad</a>. Probó 292 variables reales: con 30 casos o menos rechazó la normalidad en 24 % y con más de 50, en 72 %. En inglés.
