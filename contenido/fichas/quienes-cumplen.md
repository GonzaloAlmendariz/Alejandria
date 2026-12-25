---
en: complier characteristics, profiling compliers
simbolos: ["c", "a", "n", "X"]
alias: [perfil de los cumplidores, cumplidores, siempre participan, nunca participan, quiénes aceptan la oferta, compliers, always-takers, never-takers, complier characteristics]
preguntas: ["¿Para quién vale el efecto que medimos?", "¿Cómo son los que participaron gracias a la oferta?"]
respuesta: "El efecto de participar vale para quienes entraron gracias a la oferta. No se sabe quiénes son, pero sí cómo son en promedio."
formula: |
  $$\bar X_c=\frac{\bar X-\n{1}{a}\bar X_a-\n{2}{n}\bar X_n}{\n{3}{c}}$$
  1 arriba | parte que entra siempre
  2 arriba | parte que no entra nunca
  3 abajo | la parte que cambió por la oferta
  lee | el promedio de quienes cambiaron por la oferta es el promedio de todos, sin lo que ponen los otros dos grupos, dividido entre su parte.
figura: quienes-cumplen
apuesta:
  p: "Se sortea una oferta de capacitación. ¿Se puede señalar, uno por uno, a los que participaron gracias a la oferta?"
  o: ["No, pero sí saber su edad promedio", "Sí, son los que participaron", "No, y tampoco se sabe nada de ellos"]
  x: "Entre los que participaron hay algunos que lo habrían hecho igual, y nadie sabe cuáles. El promedio sale por resta."
confunde:
  - [ofrecido, "**\"El efecto de participar vale para todos los participantes.\"** Es falso. Vale para los que entraron por la oferta. La otra ficha calcula ese efecto. Esta dice de quién es."]
  - [a-quien-sirve, "Esa busca si el efecto es mayor en unos que en otros. Esta describe al grupo del que se está hablando."]
---
## Notación
Se sortea una oferta de capacitación. Unos la aceptan, otros no, y algunos consiguen el curso por su cuenta aunque no les tocó.

- $c$ | **La parte que cumple:** participa si le ofrecen y no participa si no. |
- $a$ | **La parte que participa siempre,** con oferta o sin ella. |
- $n$ | **La parte que no participa nunca.** |
- $X$ | **Una característica de antes:** edad, ingreso, vivir en zona rural. |
- $g$ | **La parte de todos que tiene una característica** de sí o no. | 60 % son mujeres
- $\bar X$ | **El promedio de todos.** | la raya encima es "promedio"
- $\bar X_c$, $\bar X_a$, $\bar X_n$ | **El promedio en cada uno de los tres grupos.** |

## Definición y supuestos
Cada persona pertenece a uno de los tres grupos, y se sabe el de algunas. Quien recibió la oferta y no fue es de los que **nunca** participan. Quien no la recibió y participó es de los que **siempre** participan. Los demás están mezclados.

1. La oferta se sorteó, así que los tres grupos están en la misma proporción con oferta y sin ella.
1. Nadie hace lo contrario: ninguna persona deja de participar porque le ofrecen.

No hace falta suponer que la oferta actúe solo a través de la participación. Eso se necesita para el efecto, no para el perfil.

## Teorema
### a. El tamaño de cada grupo
$n$ es la parte que no participa entre quienes recibieron la oferta. $a$ es la que participa entre quienes no la recibieron.
:::anota
$$\n{1}{c}=1-\n{2}{a}-\n{3}{n}$$
1 arriba | lo que queda
2 abajo | participó sin oferta
3 arriba | no participó con oferta
:::
### b. El promedio de quienes cumplen
$$\bar X_c=\frac{\bar X-a\bar X_a-n\bar X_n}{c}$$
### c. Una característica de sí o no
Si $c_1$ es la parte que cumple entre quienes tienen la característica, y $g$ la parte de todos que la tiene:
:::anota
$$\text{parte que la tiene entre los que cumplen}=\n{1}{g}\cdot\frac{\n{2}{c_1}}{\n{3}{c}}$$
1 arriba | su peso en la población
2 arriba | cuánto responde ese grupo
3 abajo | cuánto responde el conjunto
:::

## Demostración
**El plan.** No se puede señalar a quien cumple, pero sí a parte de los otros dos grupos. El sorteo permite usar esa parte para describir al grupo completo. Al total se le quitan los dos y queda el tercero.

### 1. Los tamaños
El sorteo deja la misma mezcla en los dos lados. Con oferta solo faltan los que nunca van, así que la parte que falta es $n$. Sin oferta solo están los que siempre van, y su parte es $a$. Los tres suman 1. **Queda probado (a).**
:::cuenta Con la capacitación
Con oferta participa el 60 %: $n=0.40$. Sin oferta, el 10 %: $a=0.10$. Entonces $c=0.50$.
:::
### 2. El promedio de todos, por partes
Cada grupo aporta según su tamaño:
:::anota
$$\bar X=\n{1}{c\bar X_c}+\n{2}{a\bar X_a}+\n{3}{n\bar X_n}$$
1 arriba | lo que se busca
2 abajo | se ve en quienes no recibieron oferta
3 arriba | se ve en quienes la recibieron
:::
Se pasan los dos últimos al otro lado y se divide entre $c$. **Queda probado (b).**
:::cuenta Edad de quienes cumplen
La edad promedio es 30. Los que nunca van tienen 36 y los que siempre van, 26. $(30-0.10\cdot26-0.40\cdot36)/0.50=13/0.50=26$.
:::
### 3. Cuando es de sí o no
De todos, una parte $g$ tiene la característica, y de esa cumple $c_1$. Los que cumplen y la tienen son $g\,c_1$ de cada persona. Los que cumplen son $c$. La parte es el cociente. **Queda probado (c).**
:::cuenta Mujeres entre quienes cumplen
Son mujeres el 60 % y entre ellas la oferta sube la participación 60 puntos. En el total, 50. $0.60\cdot0.60/0.50=0.72$.
:::

## Un ejemplo resuelto
Se ofreció una capacitación por sorteo a la mitad de 1000 personas. Los datos son inventados. El efecto sobre el ingreso de quienes fueron por la oferta es de 150 soles.

| Grupo | Parte | Edad promedio |
|:--|--:|--:|
| Van siempre | 0.10 | 26 |
| No van nunca | 0.40 | 36 |
| **Van por la oferta** | **0.50** | **26** |
| Todos | 1 | 30 |

Los 150 soles son de gente de 26 años en promedio, y entre ellos el 72 % son mujeres. En la convocatoria completa la edad es 30 y las mujeres son el 60 %.

**Qué cambia en la recomendación.** Si la institución quiere hacerla obligatoria, entrarían los que nunca van, que tienen 36 años. Para ellos no hay un efecto medido.

## Problemas
### Parte que cumple
Con el vale se vacuna el 70 % de los niños, y sin el vale, el 20 %. ¿Qué porcentaje de los niños se vacunó gracias al vale?
:::respuesta 50 0.1 %
Correcto.
:::
:::si 70
Incluye al 20 % que se habría vacunado igual.
:::
:::si 30
Son los que no se vacunan ni con el vale.
:::
:::pista
$1-a-n$, con $a=0.20$ y $n=0.30$.
:::
:::solución
$1-0.20-0.30=0.50$. También es la resta $70-20$.
:::
### Ingreso de quienes cumplen
El ingreso promedio es 1200. El 10 % participa siempre y gana 1500. El 30 % no participa nunca y gana 1000. ¿Cuánto gana en promedio el grupo que cumple?
:::respuesta 1250
Correcto.
:::
:::si 750
Falta dividir entre su parte, 0.60.
:::
:::si 1200
Es el promedio de todos. Los otros dos grupos lo mueven.
:::
:::pista
Quita $0.10\cdot1500$ y $0.30\cdot1000$.
:::
:::solución
$(1200-150-300)/0.60=1250$.
:::
### Zona rural
El 40 % de la gente es rural. La oferta sube la participación 30 puntos en zona rural y 50 en el total. ¿Qué porcentaje de quienes cumplen es rural?
:::respuesta 24 0.1 %
Correcto. Hay menos rurales entre ellos que en la población, porque respondieron menos.
:::
:::si 12
Es la parte de toda la población que es rural y cumple. Falta dividir entre 0.50.
:::
:::si 66.7
Pusiste el cociente al revés.
:::
:::pista
$g\cdot c_1/c$.
:::
:::solución
$0.40\cdot0.30/0.50=0.24$.
:::
### Hacerlo obligatorio
Un programa voluntario sube el ingreso 150 soles en quienes entraron por la oferta. El ministerio quiere hacerlo obligatorio. ¿Qué respondes?
:::opciones
- El efecto medido no incluye a quienes rechazaron la oferta, que son distintos, y convendría probarlo con ellos :: Correcto. Son el grupo que entraría y del que no hay medida.
- Todos ganarán 150 soles :: Supone que quien no quiso ir ganaría lo mismo.
- No servirá para los demás :: Tampoco se sabe. No se midió.
:::
:::pista
¿Quiénes entrarían de nuevo?
:::
:::solución
La primera.
:::
### Explicarlo a un directivo
Un directivo pregunta por qué el efecto no es "de los participantes". Respóndele en dos frases.
:::pista
¿Todos los que participaron lo hicieron por la oferta?
:::
:::solución
"Algunos participantes habrían ido aunque nadie les ofreciera, y de ellos no sabemos cuánto ganaron por ir. El efecto es de quienes fueron porque se les ofreció, que son la mitad de la convocatoria."
:::

## Cuándo no vale
- **Si alguien hace lo contrario** de lo que se le ofrece, los tres grupos no bastan.
- **Con $c$ chico,** se divide entre un número cercano a cero y el perfil salta de una muestra a otra. Da también su intervalo.
- **La característica debe ser de antes de la oferta.** El ingreso de hoy ya puede haber cambiado por participar.
- **Que se parezcan en edad no asegura que el efecto sea igual.** Pueden diferir en algo que no se midió, como las ganas.

## En R
```r
z <- rep(c(1, 1, 0, 0), c(300, 200, 50, 450))   # le ofrecieron
d <- rep(c(1, 0, 1, 0), c(300, 200, 50, 450))   # participó
edad <- c(rep(26, 300), rep(36, 200), rep(26, 50), rep(274 / 9, 450))
n <- mean(d[z == 1] == 0); a <- mean(d[z == 0] == 1); c <- 1 - a - n
(mean(edad) - a * mean(edad[z == 0 & d == 1]) - n * mean(edad[z == 1 & d == 0])) / c
```

## Para el informe
:::anota
"El programa sube el ingreso 150 soles {1:entre quienes participaron porque se les ofreció}, la mitad de los convocados. Son {2:más jóvenes y con más mujeres que el conjunto}. {3:No sabemos qué ocurriría con quienes rechazaron la oferta}."
1 arriba | de quién es el efecto
2 abajo | cómo son
3 abajo | hasta dónde llega
:::

## Dónde leerlo
- Marbach y Hangartner, 2020, <a href="https://researchonline.lse.ac.uk/id/eprint/102979" target="_blank" rel="noreferrer">Profiling compliers and non-compliers for instrumental-variable analysis</a>, en inglés. Propone el cálculo por resta y su error estándar. Se leyó la versión libre en <a href="https://arxiv.org/pdf/2103.06328" target="_blank" rel="noreferrer">arXiv</a>.

## Explícalo sin mirar
1. Cuáles son los tres grupos y a cuáles se puede señalar.
1. Cómo sale el promedio de quienes cumplen sin saber quiénes son.
1. Por qué el efecto medido puede no valer para un programa obligatorio.
1. Qué pasa con el perfil si la oferta casi no mueve la participación.
