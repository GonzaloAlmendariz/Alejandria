---
en: correspondence analysis, inertia, profiles
simbolos: ["χ²/n"]
alias: [análisis de correspondencias, mapa de correspondencias, mapa perceptual, perfiles fila, inercia, ACM, correspondencias múltiples]
preguntas: ["¿Cómo se lee un mapa de correspondencias?", "¿Qué marcas se asocian con qué grupos?"]
respuesta: "Convierte una tabla grande en un mapa. Dos filas quedan cerca si reparten sus respuestas de forma parecida, y el centro es el reparto promedio."
formula: |
  $$\text{inercia}=\frac{\n{1}{\chi^2}}{\n{2}{n}}$$
  1 arriba | cuánto se aparta la tabla de no tener relación
  2 abajo | sin el tamaño de la muestra
  lee | la inercia total es el ji cuadrado de la tabla dividido entre n.
figura: correspondencias
confunde:
  - [ji, "La prueba dice si hay relación. El mapa muestra cuál: qué filas se apartan y hacia dónde."]
  - [componentes, "Los componentes principales resumen números. Este hace lo mismo con una tabla de conteos."]
---
## La idea
Una tabla de 12 regiones por 9 medios de comunicación tiene 108 números. Un mapa de correspondencias la dibuja en un plano.

Parte de los **perfiles**: el reparto de cada fila, en porcentajes. El centro del mapa es el perfil promedio. Una fila queda lejos del centro si su reparto es muy distinto, y dos filas quedan cerca si sus repartos se parecen.

La **inercia** es cuánto se aparta toda la tabla del reparto promedio. El mapa la divide entre los ejes, igual que los componentes principales dividen la varianza. Debajo de cada eje va su parte.

**Cuatro reglas para leerlo:**
1. **Primero, cuánto muestra.** Si los dos ejes suman 57 %, falta casi la mitad.
1. **Fila con fila y columna con columna.** Cerca quiere decir parecidas.
1. **Fila con columna, no por cercanía.** Se mira si están en la misma dirección desde el centro y qué tan lejos.
1. **El mapa muestra diferencias con el promedio, no tamaños.** La radio puede ser lo más usado en todas partes y quedar en el centro.

## Un ejemplo resuelto
Medio principal para informarse, 600 personas, datos inventados:

| | Redes | Televisión | Radio | Total |
|:--|--:|--:|--:|--:|
| Costa | 120 | 60 | 20 | 200 |
| Sierra | 60 | 70 | 70 | 200 |
| Selva | 60 | 20 | 120 | 200 |

En porcentajes, la costa es 60, 30 y 10. El promedio es 40, 25 y 35.

$\chi^2=129.4$, y la inercia es
:::anota
$$\frac{129.4}{\n{1}{600}}=0.216=\n{2}{0.183}+\n{3}{0.032}$$
1 abajo | las personas
2 arriba | primer eje: 85 %
3 abajo | segundo eje: 15 %
:::

En el primer eje, la costa queda en $-0.52$ y la selva en $0.53$. La radio está del lado de la selva, en $0.58$, y las redes y la televisión, del otro. La sierra está en el centro de ese eje, y en el segundo se va hacia la televisión.

Una frase resume el mapa: de la costa a la selva se pasa de redes a radio, y la sierra usa más televisión que el promedio.

## Problemas
### Inercia de una tabla
Una tabla con 1500 personas tiene $\chi^2=60$. ¿Cuál es su inercia?
:::respuesta 0.04
Correcto.
:::
:::si 0.2
Sacaste la raíz. En una tabla de dos por dos, esa sería la V de Cramér.
:::
:::si 25
Dividiste al revés.
:::
:::pista
$60/1500$.
:::
:::solución
$0.04$. Es una relación débil, aunque con 1500 personas el valor p sea casi cero. Un mapa la dibujaría igual de grande que una fuerte.
:::
### Parte que muestra un eje
La inercia total es 0.040 y la del primer eje, 0.035. ¿Qué parte muestra ese eje, en porcentaje?
:::respuesta 87.5 %
Correcto.
:::
:::si 12.5
Esa es la parte que queda fuera.
:::
:::pista
$0.035/0.040$.
:::
:::solución
$87.5\,\%$. Se podría contar todo con una sola línea.
:::
### Cercanía entre fila y columna
En un mapa, "Loreto" queda pegado a "periódico", los dos muy cerca del centro. Un informe dice que en Loreto se lee mucho el periódico. ¿Es correcto?
:::opciones
- No: cerca del centro quiere decir que los dos se parecen al promedio :: Correcto. Hay que mirar la tabla. Loreto puede leerlo poco, igual que todos.
- Sí, porque están juntos :: La distancia entre una fila y una columna no se lee así.
- Sí, si el mapa muestra más del 80 % :: Eso mejora la lectura entre filas. No cambia lo que quiere decir el centro.
:::
:::pista
¿Qué representa el centro?
:::
:::solución
Antes de escribir una conclusión se vuelve a la tabla de porcentajes. El mapa sirve para saber dónde mirar.
:::

## Cuándo no vale
- **Con una fila de pocos casos,** su perfil es ruido y puede quedar en un extremo del mapa. Se junta con otra.
- **Con una tabla chica,** de tres por tres, los porcentajes dicen lo mismo sin explicar un mapa.
- **No prueba nada.** No tiene errores estándar a la vista. Antes va la [[ji|prueba]], con el diseño de la encuesta.
- **Si las filas están en orden,** como la edad, los puntos suelen formar un arco. Es un efecto del método.
- **Con más de dos preguntas** están las [[correspondencias-multiples]].

## En R
```r
t <- matrix(c(120, 60, 20, 60, 70, 70, 60, 20, 120), 3, byrow = TRUE)
chisq.test(t)$statistic / sum(t)                                      # 0.216
P <- t / sum(t); f <- rowSums(P); k <- colSums(P)
v <- svd((P - f %o% k) / sqrt(f %o% k))$d^2
round(v[1:2] / sum(v), 2)                                             # 0.85 0.15
# con el mapa: MASS::corresp(t, nf = 2) o el paquete ca
```

## Para el informe
"El mapa muestra el 100 % de la inercia. El primer eje va de las redes a la radio, y separa la costa de la selva. En la sierra se usa la televisión 10 puntos más que en el promedio."

## Dónde leerlo
<a href="https://www.fbbva.es/wp-content/uploads/2017/05/dat/greenacre_c08_ok_2010.pdf" target="_blank" rel="noreferrer">Biplots in Practice</a>, de Michael Greenacre, capítulo 8, en inglés. Con los errores comunes al leer estos mapas: <a href="https://www.r-bloggers.com/2017/05/how-to-interpret-correspondence-analysis-plots-it-probably-isnt-the-way-you-think/" target="_blank" rel="noreferrer">esta guía</a>.
