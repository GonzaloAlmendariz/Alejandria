---
en: order statistics, maximum and minimum
simbolos: ["x_(1)", "x_(n)"]
alias: [estadísticos de orden, order statistics, valor máximo de una muestra, valor mínimo, el más lento de varios, el récord]
preguntas: ["El proyecto termina cuando termina el último equipo. ¿Cuándo será?", "¿Por qué el valor más alto crece si entrevisto a más gente?"]
respuesta: "El máximo de varios casos casi siempre está muy por encima del promedio, y sube con cada caso que se agrega. No describe a la población: describe cuántos miraste."
formula: |
  $$P(\text{todos}\le x)=\n{1}{F(x)}^{\n{2}{n}}$$
  1 abajo | que uno no pase de equis
  2 arriba | y que tampoco pasen los demás
  lee | la probabilidad de que todos estén por debajo es la de uno, elevada a ene.
figura: minimo-maximo
confunde:
  - [promedio-enganoso, "Esa ficha usa esta idea para planes. Esta muestra la cuenta y cuánto se espera del máximo."]
  - [atipicos, "**\"El máximo es un atípico.\"** Siempre hay un máximo, y en una muestra grande es normal que quede lejos."]
---
## La idea
Cinco equipos salen a campo. Cada uno tiene 90 % de probabilidad de terminar en 10 días. ¿Terminará el campo en 10 días?

Tienen que cumplir **los cinco**: $0.9^5=59\,\%$. El campo termina cuando termina el más lento, y eso es un máximo.

**Para el máximo,** todos deben estar por debajo. **Para el mínimo,** todos deben estar por encima. En los dos casos se multiplica.

**Cuánto se espera.** Si cada valor puede caer en cualquier punto entre 0 y 1, con la misma probabilidad, $n$ valores dejan $n+1$ espacios iguales en promedio:
:::anota
$$\text{mínimo: }\n{1}{\frac1{n+1}}\qquad\text{máximo: }\n{2}{\frac n{n+1}}$$
1 arriba | el primer espacio
2 abajo | todos menos el último
:::

**Cuidado con los récords.** "El hogar con más ingreso de la encuesta gana 40 mil soles." Con el doble de entrevistas ese número sería mayor, en la misma ciudad. Dos encuestas de distinto tamaño no se comparan por su máximo.

## Un ejemplo resuelto
Cada equipo puede tardar cualquier número entre 10 y 20 días, con la misma probabilidad. El promedio es 15:

| Equipos | El primero termina | El último termina |
|--:|--:|--:|
| 1 | 15 | 15 |
| 2 | 13.3 | 16.7 |
| 5 | 11.7 | 18.3 |
| 9 | 11 | 19 |

:::anota
$$10+\n{1}{10}\cdot\n{2}{\frac56}=18.3$$
1 abajo | lo que hay entre 10 y 20
2 arriba | el máximo de cinco
:::

**Quien planifica con 15 días se equivoca casi siempre.** Que los cinco terminen en 15 tiene una probabilidad de $0.5^5=3\,\%$.

## Problemas
### El último de cuatro
Cuatro pedidos pueden llegar cualquier día entre 0 y 30, con la misma probabilidad. ¿En qué día se espera el último?
:::respuesta 24 0.05
Correcto.
:::
:::si 15
Ese es el promedio de un pedido.
:::
:::si 6
Ese es el primero.
:::
:::pista
$30\cdot\frac45$.
:::
:::solución
$30\cdot\frac45=24$. El primero se espera el día 6.
:::
### Diez distritos a tiempo
Cada distrito entrega a tiempo con probabilidad de 95 %, sin depender de los otros. ¿Qué probabilidad hay de que entreguen a tiempo los 10?
:::respuesta 59.9 0.2 %
Correcto.
:::
:::si 95
Esa es la de uno solo.
:::
:::si 50
Las probabilidades de fallar no se restan una por una: eso cuenta dos veces los casos con dos fallas.
:::
:::pista
$0.95^{10}$.
:::
:::solución
$0.95^{10}=0.599$.
:::
### Lluvia récord
Una estación nueva midió 5 años y su máximo fue 60 mm. Otra mide desde hace 80 años y su máximo es 95 mm. ¿Llueve más fuerte en la segunda?
:::opciones
- No se sabe: con más años el máximo es mayor aunque llueva igual :: Correcto. Se comparan los mismos 5 años, o el promedio del máximo anual.
- Sí, 35 mm más :: Parte de la diferencia es la cantidad de años.
- Llueve más en la primera, porque es nueva :: Que sea nueva no dice nada de la lluvia.
:::
:::pista
¿Cuántas oportunidades tuvo cada una?
:::
:::solución
La misma trampa aparece al comparar "el peor caso" de una región con 20 postas y otra con 200.
:::

## Cuándo no vale
- **Si los equipos se atrasan juntos,** por lluvia o por falta de formularios, multiplicar exagera el riesgo. No son independientes.
- **La regla de los espacios iguales** es solo para valores repartidos parejo. Con campanas o colas largas el máximo se calcula de otro modo.
- **El máximo no se usa para estimar un tope** sin corregirlo: siempre queda corto o justo.
- **Para el máximo de cada año,** con pocos años de datos, está [[maximos-anuales]].

## En R
```r
n <- c(1, 2, 5, 9)
round(10 + 10 / (n + 1), 1); round(10 + 10 * n / (n + 1), 1)
set.seed(1); mean(replicate(20000, max(runif(5, 10, 20))))    # cerca de 18.3
```

## Para el informe
"El trabajo de campo termina con el último equipo. Con cinco equipos se esperan 18 días, aunque cada uno tarde 15 en promedio."

## Dónde leerlo
Las notas de Colorado explican <a href="https://www.colorado.edu/amath/sites/default/files/attached-files/order_stats.pdf" target="_blank" rel="noreferrer">el mínimo, el máximo y los puestos intermedios</a>. En inglés.
