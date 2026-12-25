---
en: Weibull distribution
simbolos: ["γ", "α"]
alias: [distribución de Weibull, Weibull distribution, riesgo de falla, tasa de falla, desgaste, vida útil de un equipo, mantenimiento preventivo]
preguntas: ["¿Un equipo viejo falla más que uno nuevo?", "¿Conviene cambiar las bombas de agua antes de que se rompan?"]
respuesta: "Describe cuánto dura algo cuando el riesgo de fallar cambia con la edad. Un solo número dice si sube por desgaste, baja o se mantiene."
formula: |
  $$P(T>t)=e^{-(t/\n{1}{\alpha})^{\n{2}{\gamma}}}$$
  1 abajo | la edad que solo pasa el 37 %
  2 arriba | la forma: más de 1 es desgaste
  lee | la probabilidad de durar más de te es e a la menos, te entre alfa, a la gamma.
figura: weibull
confunde:
  - [exponencial, "Es el caso con forma igual a 1: el riesgo no cambia con la edad."]
  - [supervivencia, "La curva de Kaplan-Meier dibuja lo que pasó sin suponer una forma. La de Weibull supone una y permite proyectar."]
---
## La idea
Una posta tiene bombas de agua. ¿Se cambian cada cinco años o cuando se rompan? **Depende de una sola cosa: si el riesgo sube con la edad.**

| Forma $\gamma$ | El riesgo de fallar | Ejemplo |
|:--|:--|:--|
| Menos de 1 | baja: lo que iba a fallar ya falló | piezas con defectos, negocios nuevos |
| 1 | no cambia | un golpe, un accidente |
| Más de 1 | sube: hay desgaste | motores, techos, vacunas que pierden efecto |

El otro número, $\alpha$, es la escala: la edad que solo supera el 37 %, sea cual sea la forma.

**Por qué importa.** Cambiar una pieza antes de que falle solo ayuda si hay desgaste. Con forma 1 la nueva falla igual que la vieja. Con menos de 1 es peor: se cambia una pieza ya probada por una que puede venir mala.

## Un ejemplo resuelto
Bombas con escala de 10 años. Son datos inventados. ¿Cuántas llegan a 5 años, y cuántas de las que llegaron a 10 duran otros 5?

| Forma | Llega a 5 | De las de 10, otros 5 más |
|--:|--:|--:|
| 0.5 | 49 % | 80 % |
| 1 | 61 % | 61 % |
| 2 | 78 % | 29 % |

:::anota
$$\frac{\n{1}{e^{-1.5^2}}}{\n{2}{e^{-1^2}}}=e^{-1.25}=29\,\%$$
1 arriba | durar más de 15 años
2 abajo | haber llegado a 10
:::

**Compara las dos columnas.** Con forma 2, una bomba de 10 años es mucho peor que una nueva: se cambia. Con 0.5 es mejor que una nueva: se deja.

## Problemas
### Llegar a la mitad
Un techo tiene una escala de 8 años y una forma de 2. ¿Qué porcentaje dura más de 4 años?
:::respuesta 77.9 0.2 %
Correcto.
:::
:::si 60.7
Falta elevar a la forma: usaste 0.5 en lugar de 0.25.
:::
:::si 22.1
Esos son los que fallan antes.
:::
:::pista
$e^{-(4/8)^2}$.
:::
:::solución
$e^{-0.25}=0.779$.
:::
### Vida mediana
Una bomba tiene una escala de 10 años y una forma de 2. ¿A qué edad ha fallado la mitad?
:::respuesta 8.33 0.03 años
Correcto.
:::
:::si 10
A los 10 años ya falló el 63 %.
:::
:::si 6.93
Ese es el resultado con forma 1.
:::
:::pista
Busca $t$ con $(t/10)^2=\log2=0.693$.
:::
:::solución
$10\cdot\sqrt{0.693}=8.33$.
:::
### Cambiar antes
Las tabletas de campo tienen una forma estimada de 0.7. El proveedor propone cambiarlas todas cada año. ¿Conviene?
:::opciones
- No: las que pasaron el primer año fallan menos que las nuevas :: Correcto. Mejor una garantía al comienzo y una semana de prueba.
- Sí, siempre es mejor prevenir :: Prevenir ayuda cuando hay desgaste, y 0.7 dice lo contrario.
- Da igual :: Daría igual con forma 1.
:::
:::pista
¿Sube o baja el riesgo con la edad?
:::
:::solución
La forma también es una estimación. Antes de decidir se mira si su intervalo incluye el 1.
:::

## Cuándo no vale
- **El riesgo que baja y después sube,** como en la vida humana, no cabe en una sola Weibull.
- **Con pocos equipos que ya fallaron,** la forma se estima muy mal. Los que siguen funcionando también informan: [[supervivencia]].
- **Si se mezclan marcas o climas,** el riesgo parece bajar porque las peores salen primero, aunque cada una se desgaste.

## En R
```r
s <- function(t, g) exp(-(t / 10)^g); g <- c(0.5, 1, 2)
round(100 * s(5, g)); round(100 * s(15, g) / s(10, g))     # 49 61 78 y 80 61 29
# survival::survreg(Surv(edad, fallo) ~ 1, dist = "weibull"): la forma es 1 / scale
```

## Para el informe
"El riesgo de falla crece con la edad (forma de 2.0). Cambiar las bombas a los ocho años evita la mitad de las roturas."

## Dónde leerlo
El manual de NIST da <a href="https://itl.nist.gov/div898/handbook/apr/section1/apr162.htm" target="_blank" rel="noreferrer">las fórmulas, el significado de la forma y dónde se usa</a>. En inglés.
