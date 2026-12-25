---
en: Friedman test
simbolos: ["W"]
alias: [prueba de Friedman, Friedman test, W de Kendall, Kendall's W, concordancia de Kendall, comparar varios órdenes, ranking de opciones]
preguntas: ["Cada persona ordenó tres opciones. ¿Hay una preferida?", "¿Cómo comparo varias calificaciones de las mismas personas?"]
respuesta: "Cada persona ordena las opciones a su manera. Se suman los puestos de cada opción y se mira si se separan más de lo que saldría por azar."
formula: |
  $$\n{1}{14},\quad20,\quad\n{2}{26}$$
  1 arriba | suma de puestos de la opción preferida
  2 abajo | la que más veces quedó última
  lee | catorce, veinte y veintiséis.
figura: friedman
confunde:
  - [kruskal, "Allí hay personas distintas en cada grupo y una sola fila de puestos. Aquí cada persona arma su propia fila."]
  - [comparacion-pares, "Esa ficha parte de elecciones de a dos. Aquí cada persona ordena todas las opciones a la vez."]
---
## La idea
Diez vecinos ordenan tres proyectos: parque, pista y posta. Unos son entusiastas y otros exigentes, y eso no importa: **solo cuenta en qué puesto dejó cada uno a cada proyecto.** Al comparar dentro de la misma persona, desaparece que unos califiquen siempre alto.

Si nadie tuviera preferencias, los puestos se repartirían al azar y las tres sumas serían parecidas. La prueba mide cuánto se separan.

**La W de Kendall dice cuánto coinciden las personas.** Va de 0, sin ningún acuerdo, a 1, todas con el mismo orden. Es lo que conviene informar junto a la prueba: una encuesta grande puede ser significativa con una W de 0.05.

## Un ejemplo resuelto
Cómo ordenaron los diez vecinos, con 1 para el preferido. Son datos inventados:

| Vecinos | Parque | Pista | Posta |
|--:|--:|--:|--:|
| 5 | 1 | 2 | 3 |
| 2 | 1 | 3 | 2 |
| 2 | 2 | 1 | 3 |
| 1 | 3 | 2 | 1 |
| Suma de puestos | 14 | 20 | 26 |

Sin preferencias, cada suma sería 20. La prueba:
:::anota
$$\frac{12}{\n{1}{10}\cdot\n{2}{3}\cdot4}(14^2+20^2+26^2)-3\cdot10\cdot4=7.2$$
1 arriba | vecinos
2 abajo | proyectos
:::
Con 2 grados de libertad el corte es 5.99: $p=0.03$. **El parque va primero.**

**El acuerdo:** $W=7.2/(10\cdot2)=0.36$. Hay una preferencia, con bastantes opiniones distintas.

## Problemas
### Suma esperada
Doce personas ordenan cinco opciones, del 1 al 5. Sin preferencias, ¿cuánto sumarían los puestos de cada opción?
:::respuesta 36 0.1
Correcto.
:::
:::si 60
Eso saldría si todas la pusieran última.
:::
:::si 12
Eso saldría si todas la pusieran primera.
:::
:::pista
El puesto promedio es 3.
:::
:::solución
$12\cdot3=36$.
:::
### Acuerdo entre jueces
Con 20 jueces y 4 opciones, la prueba de Friedman da 24. ¿Cuánto vale la W de Kendall?
:::respuesta 0.4 0.005
Correcto.
:::
:::si 0.3
Dividiste entre 80. Se usan las opciones menos 1.
:::
:::si 1.2
Falta dividir entre las opciones menos 1.
:::
:::pista
$24/(20\cdot3)$.
:::
:::solución
$24/60=0.4$.
:::
### Opciones que faltan
De 200 personas, 60 solo marcaron su primera opción. ¿Qué se hace?
:::opciones
- Se informa la primera opción de las 200 y el orden completo de las 140 :: Correcto. Cada resultado lleva su base.
- Se completa el orden de las 60 al azar :: Agrega respuestas que nadie dio.
- Se usa Friedman con las 200 :: Necesita que cada persona haya ordenado todas las opciones.
:::
:::pista
¿Qué información dio cada grupo?
:::
:::solución
Se revisa también si las 60 se parecen a las demás. Ordenar cansa, y quienes abandonan no son cualquiera.
:::

## Cuándo no vale
- **Si a una persona le falta un puesto,** sale de la cuenta. Con muchas así se usa un modelo.
- **No dice qué opciones se diferencian.** Después se comparan de a dos, con corrección: [[comparar-grupos]].
- **Si el resultado es un número con unidades,** está [[medidas-repetidas]], que usa más información.
- **Una suma de puestos no es una nota.** Una opción que divide a la gente puede sumar igual que una que a todos les parece regular.

## En R
```r
orden <- rbind(matrix(c(1, 2, 3), 5, 3, TRUE), matrix(c(1, 3, 2), 2, 3, TRUE),
               matrix(c(2, 1, 3), 2, 3, TRUE), c(3, 2, 1))
colSums(orden)                                     # 14 20 26
prueba <- friedman.test(orden); prueba             # 7.2, p = 0.027
unname(prueba$statistic) / (nrow(orden) * 2)       # W = 0.36
```

## Para el informe
"El parque fue el proyecto preferido (prueba de Friedman, p = 0.03), con un acuerdo moderado entre los vecinos (W de Kendall = 0.36)."

## Dónde leerlo
La Universidad de Sheffield tiene una <a href="https://sheffield.ac.uk/media/35112/download" target="_blank" rel="noreferrer">guía corta de la prueba de Friedman</a>, con comparaciones de a dos y W de Kendall. En inglés.
