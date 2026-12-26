---
en: index of dissimilarity, Aitchison distance
simbolos: []
alias: [índice de disimilitud, index of dissimilarity, distancia de Aitchison, distancia entre repartos, comparar dos repartos, índice de Duncan]
preguntas: ["¿Cuánto se diferencian dos repartos?", "¿Pasar de 1 a 3 % es igual que pasar de 50 a 52 %?"]
respuesta: "Se suman las diferencias en puntos y se divide entre dos: es la parte que tendría que cambiar de lugar. Si importan las partes chicas, se comparan razones."
confunde:
  - [mezcla-distancia, "Allí se comparan personas con variables de distinto tipo. Aquí, dos repartos que suman 100."]
  - [ji, "La prueba ji cuadrado dice si la diferencia puede ser azar. Aquí se mide su tamaño."]
---
## La idea
Los cursos que ofrece un instituto y los que piden las empresas se reparten distinto. ¿Cuánto?

**En puntos.** Se restan parte por parte, sin signo, se suman y se divide entre 2:
:::anota
$$D=\n{1}{\frac12}\sum_j\n{2}{|p_j-q_j|}$$
1 abajo | cada punto se cuenta dos veces
2 arriba | diferencia de cada parte
:::
$D$ es el **índice de disimilitud.** Va de 0 a 100 y dice qué parte tendría que cambiar de lugar para que los dos repartos sean iguales.

**En razones.** Para una parte chica, dos puntos son mucho. La distancia de Aitchison compara los logaritmos de las razones y trata igual a 1 frente a 3 que a 20 frente a 60.

## Un ejemplo resuelto
| Área | Se ofrece | Se pide | Diferencia |
|:--|--:|--:|--:|
| Administración | 50 | 40 | 10 |
| Informática | 30 | 30 | 0 |
| Mecánica | 20 | 30 | 10 |

:::anota
$$D=\frac{\n{1}{10+0+10}}{2}=10$$
1 arriba | lo que sobra y lo que falta
:::
**Hay que mover 10 de cada 100 vacantes,** de administración a mecánica.

Ahora, dos cambios del tiempo dedicado a tres medios:

| | Radio | Televisión | Internet | $D$ | En razones |
|:--|--:|--:|--:|--:|--:|
| Al inicio | 1 | 49 | 50 | | |
| Cambio A | 3 | 47 | 50 | 2 | 0.91 |
| Cambio B | 1 | 47 | 52 | 2 | 0.06 |

En puntos son iguales. **En razones, A es dieciséis veces B,** porque la radio se triplicó. Cuál importa depende de si se mira el conjunto o a la radio.

## Problemas
### Disimilitud entre dos repartos
Los repartos son 60, 30 y 10, y 40, 40 y 20. ¿Cuánto es el índice de disimilitud?
:::respuesta 20 0.001
Correcto.
:::
:::si 40
Falta dividir entre 2.
:::
:::pista
Las diferencias son 20, 10 y 10.
:::
:::solución
$40/2=20$.
:::
### Cambio de una parte chica
Una parte pasa de 2 a 6 % y otra, de 50 a 54 %. ¿Por cuánto se multiplicó la primera?
:::respuesta 3 0.001 veces
Correcto. La otra se multiplicó por 1.08.
:::
:::si 4
Son los puntos que subió.
:::
:::pista
$6/2$.
:::
:::solución
$6/2=3$.
:::
### Medida para becas
Se compara la distribución de becas por región con la de alumnos por región. Se quiere saber cuántas becas habría que mover. ¿Qué medida sirve?
:::opciones
- El índice de disimilitud, por el total de becas :: Correcto. Da directamente cuántas cambiarían de región.
- La distancia en razones :: Daría mucho peso a las regiones con pocos alumnos y no se traduce en becas.
- La correlación entre los dos repartos :: Puede ser alta aunque falten muchas becas en una región grande.
:::
:::pista
¿Qué mide la mitad de la suma de las diferencias?
:::
:::solución
Con 5000 becas y $D=12$, habría que mover 600.
:::

## Cuándo no vale
- **Las partes tienen un orden.** Mover de "malo" a "regular" no es igual que de "malo" a "excelente", y $D$ los cuenta igual.
- **Cambia el número de categorías.** Con más categorías, $D$ sube solo.
- **Muestras chicas.** El azar crea diferencias, y todas suman. Dos muestras del mismo reparto nunca dan 0.

## En R
```r
D <- function(p, q) sum(abs(p - q)) / 2
c(D(c(50, 30, 20), c(40, 30, 30)), D(c(60, 30, 10), c(40, 40, 20)))   # 10 y 20
aitchison <- function(p, q) { d <- log(p / q); sqrt(sum((d - mean(d))^2)) }
ini <- c(1, 49, 50); round(c(aitchison(ini, c(3, 47, 50)), aitchison(ini, c(1, 47, 52))), 2)   # 0.91 y 0.06
```

## Para el informe
"La oferta y la demanda difieren en 10 puntos (índice de disimilitud): una de cada diez vacantes tendría que pasar de administración a mecánica."

## Dónde leerlo
El <a href="https://coascenters.howard.edu/dissimilarity-index-tutorial" target="_blank" rel="noreferrer">tutorial de la Universidad Howard</a> calcula el índice paso a paso para barrios. En inglés.
