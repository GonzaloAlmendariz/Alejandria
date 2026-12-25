---
en: sufficient statistic
simbolos: []
alias: [estadístico suficiente, sufficient statistic, suficiencia, teorema de factorización, factorization theorem, resumen sin pérdida, reducción de datos]
preguntas: ["¿Puedo guardar solo los totales y botar los casos?", "¿Qué resumen conserva todo lo que hace falta?"]
respuesta: "Un resumen es suficiente si, una vez que lo tienes, los datos completos no agregan nada sobre lo que quieres estimar. Vale para un modelo, no para toda pregunta."
formula: |
  $$P(\n{1}{\text{orden}}\mid\n{2}{2\text{ síes de }5})=\frac1{10}$$
  1 arriba | en qué puesto salieron
  2 abajo | el resumen
  lee | conocido el total, los diez órdenes posibles tienen la misma probabilidad.
figura: suficiente
confunde:
  - [verosimilitud, "La verosimilitud compara valores posibles del parámetro. Dos bases con el mismo resumen suficiente tienen la misma, salvo un factor."]
  - [buen-estimador, "**\"Suficiente es que alcanza la muestra.\"** Aquí la palabra dice otra cosa: que el resumen no perdió información."]
---
## La idea
Cinco entrevistas, sí o no. Se anotó solo el total: 2 síes. ¿Se perdió algo para estimar la proporción?

**No.** Si las entrevistas no dependen unas de otras, el orden no informa. Sabiendo que fueron 2, los diez órdenes posibles son igual de probables, valga lo que valga la proporción real. Mirar el orden es mirar un sorteo que no tiene que ver con ella.

**La prueba práctica:** ¿la probabilidad de los datos se puede escribir usando solo el resumen? Aquí es $p^2(1-p)^3$, y lo único que entra de los datos es el 2.

| Se supone | Basta con guardar |
|:--|:--|
| Sí o no, independientes | cuántos síes y cuántas entrevistas |
| Conteos de Poisson | el total y el tiempo observado |
| Campana | cuántos, promedio y desviación |
| Todos los valores igual de probables entre 0 y un tope | el valor más alto |

**Cuidado con el "se supone".** El resumen es suficiente para ese modelo. Si el modelo está mal, lo que se botó era justo lo que hacía falta para notarlo.

## Un ejemplo resuelto
¿Cambia algo la proporción real? Un orden cualquiera, SSNNN, contra todos los que tienen 2 síes:

| Proporción real | Ese orden | 2 síes, en cualquier orden | División |
|--:|--:|--:|--:|
| 0.3 | 0.0309 | 0.3087 | 0.10 |
| 0.6 | 0.0230 | 0.2304 | 0.10 |

:::anota
$$\frac{\n{1}{0.3^2\cdot0.7^3}}{\n{2}{10}\cdot0.3^2\cdot0.7^3}=0.10$$
1 arriba | un orden
2 abajo | los órdenes que hay con 2 síes
:::

**La proporción se cancela.** El orden no puede distinguir 0.3 de 0.6.

**Ahora la trampa.** Si las cinco entrevistas son SSNNN y las dos primeras las hizo otro encuestador, el orden sí importa. No para la proporción, sino para saber si los dos encuestadores miden igual. El total borró esa pista.

## Problemas
### Un orden entre todos
En 6 entrevistas hubo 2 síes. Sabiendo eso, ¿qué probabilidad tiene que hayan sido la primera y la última?
:::respuesta 6.67 0.05 %
Correcto. No hizo falta conocer la proporción.
:::
:::si 3.33
Contaste cada pareja dos veces.
:::
:::si 1.56
Eso es 1 entre 64. Faltó usar que hubo exactamente 2 síes.
:::
:::pista
Hay 15 maneras de elegir 2 puestos entre 6.
:::
:::solución
$1/15=6.67\,\%$.
:::
### Guardar menos
Un equipo borra la base y guarda, por distrito, cuántas entrevistas hubo y el promedio de edad. Después quiere un intervalo para el promedio. ¿Qué falta?
:::opciones
- La desviación de cada distrito :: Correcto. Sin ella no hay error estándar.
- Nada, el promedio es suficiente :: Lo sería solo si la desviación se conociera de antes.
- La edad de cada persona, sin remedio :: Para el promedio y su error bastan tres números.
:::
:::pista
¿Con qué se calcula el error estándar?
:::
:::solución
Con número de casos, promedio y desviación se pueden hasta juntar distritos.
:::
### Promedio o mediana
En datos con forma de campana, ¿qué pasa si se guarda solo la mediana?
:::opciones
- Se pierde precisión: el promedio aprovecha todos los valores :: Correcto. Para estimar igual de bien harían falta 57 % más casos.
- Nada, en una campana son iguales :: Son iguales en la población. En una muestra, la mediana varía más.
- Mejora, porque resiste los extremos :: Resiste, y en una campana de verdad no hay de qué defenderse.
:::
:::pista
¿Cuál de los dos usa cada valor?
:::
:::solución
La varianza de la mediana es unas $\pi/2=1.57$ veces la del promedio. Si se sospecha que hay valores extremos, la mediana puede ser mejor negocio.
:::

## Cuándo no vale
- **Si hay pesos o conglomerados,** el total no alcanza. Hace falta el peso, la manzana y el estrato de cada caso.
- **Para comprobar el modelo** se necesitan los datos. Un promedio y una desviación pueden venir de nubes muy distintas.
- **Para una pregunta nueva,** como la diferencia entre hombres y mujeres, el resumen de antes ya no sirve.

## En R
```r
p <- c(0.3, 0.6)
uno <- p^2 * (1 - p)^3
round(uno / dbinom(2, 5, p), 2)          # 0.1 y 0.1
1 / choose(6, 2)                         # 0.0667
```

## Para el informe
"Por protección de datos se conservan solo los totales por distrito. Bastan para reproducir los porcentajes y sus errores, no para nuevos cruces."

## Dónde leerlo
El material del curso Stat 210A de Berkeley explica <a href="https://stat210a.berkeley.edu/fall-2024/reader/sufficiency.html" target="_blank" rel="noreferrer">la definición y el teorema de factorización con monedas</a>. En inglés, avanzado.
