---
en: randomized saturation design, two-stage randomization
simbolos: ["π", "d", "q"]
alias: [sorteo en dos niveles, sorteo en dos etapas, saturación, medir derrames, desplazamiento, efecto total, randomized saturation, partial population, two-stage randomization, displacement effects]
preguntas: ["¿Cómo mido si el programa afecta a los vecinos?", "¿Los empleos que consigue el curso se los quita a otros?"]
respuesta: "Se sortea qué lugares tienen programa y, dentro de ellos, qué personas lo reciben. Así se mide lo que ganan los participantes, sus vecinos y el lugar entero."
formula: |
  $$\text{total}=\n{1}{\pi}\cdot\n{2}{d}+(1-\pi)\cdot\n{3}{q}$$
  1 arriba | la parte que recibe el programa
  2 abajo | cuánto le cambia a quien lo recibe
  3 abajo | cuánto le cambia al vecino
  lee | el efecto total es la parte que lo recibe por lo que gana, más la parte que no lo recibe por lo que le cambia.
figura: sorteo-dos-niveles
apuesta:
  p: "Un curso se sortea entre jóvenes de una ciudad. Trabaja el 46 % de quienes lo tomaron y el 37 % de quienes no. En ciudades parecidas sin curso trabaja el 40 %. La mitad de los jóvenes lo tomó. ¿Cuánto subió el empleo de la ciudad?"
  o: ["1.5 puntos", "9 puntos", "6 puntos"]
  x: "Los que tomaron el curso ganaron 6 puntos y los demás perdieron 3. La ciudad queda en 41.5 %."
confunde:
  - [derrames, "Esa explica qué es un derrame y por qué engaña. Esta dice cómo sortear para medirlo."]
  - [dos-etapas, "**\"Es una muestra en dos etapas.\"** Es falso. Allí se elige a quién encuestar. Aquí se decide quién recibe el programa, primero por lugar y después por persona."]
---
## Notación
Hay lugares con programa y lugares sin él. Dentro de los que tienen, solo una parte lo recibe. Quedan tres grupos de personas y tres promedios:

- $\bar y_{\text{con}}$ | **Quienes recibieron el programa.** |
- $\bar y_{\text{vec}}$ | **Sus vecinos,** que viven en el mismo lugar y no lo recibieron. |
- $\bar y_{\text{sin}}$ | **Quienes viven donde no hubo nada.** Se llama control puro. |
- $\pi$ | **La parte de cada lugar que lo recibe.** Se lee "pi". No es el 3.14. |
- $d$ | **Lo que cambia para quien lo recibe,** frente a no haber programa en su lugar. |
- $q$ | **El derrame:** lo que cambia para el vecino. |

:::anota
$$d=\n{1}{\bar y_{\text{con}}}-\n{2}{\bar y_{\text{sin}}}\qquad q=\n{3}{\bar y_{\text{vec}}}-\bar y_{\text{sin}}$$
1 arriba | quienes lo recibieron
2 abajo | los lugares donde no hubo nada
3 arriba | los vecinos que no lo recibieron
:::

## Definición y supuestos
El **sorteo en dos niveles** (*randomized saturation*) decide primero qué lugares tendrán programa y a qué parte llegará. Después sortea a las personas dentro de cada lugar. Se supone que:

1. Los dos sorteos se respetaron.
1. Lo que pasa en un lugar no afecta a otro. El derrame se queda adentro.
1. Hay lugares donde no se hizo nada.

## Teorema
### a. Cada efecto con su grupo
Las dos restas de arriba aciertan en promedio: $d$ mide lo que cambia para los participantes y $q$, lo que cambia para sus vecinos.
### b. El efecto en el lugar
$$\n{1}{\bar y_{\text{lugar con programa}}}-\bar y_{\text{sin}}=\pi d+(1-\pi)q$$
### c. Lo que ve un sorteo de un solo nivel
:::anota
$$\bar y_{\text{con}}-\bar y_{\text{vec}}=\n{1}{d-q}$$
1 abajo | aumenta si el vecino pierde
:::

## Demostración
**El plan.** El sorteo de lugares da un punto de comparación limpio. Con él se obtienen los dos efectos, y se promedian según cuánta gente hay en cada grupo.

### 1. Un punto de comparación limpio
El primer sorteo hace que los lugares con y sin programa se parezcan en todo. El segundo hace que participantes y vecinos sean una parte al azar de su lugar. Entonces los tres grupos habrían tenido el mismo promedio si no hubiera habido programa. Ese promedio lo muestran los lugares donde no se hizo nada. **Queda probado (a).**
:::cuenta El curso de empleo
$d=46-40=6$ puntos. $q=37-40=-3$ puntos.
:::
### 2. El promedio del lugar
En un lugar con programa, una parte $\pi$ tiene promedio $\bar y_{\text{con}}$ y el resto, $\bar y_{\text{vec}}$. Se reemplaza cada uno por el control más su efecto:
:::anota
$$\pi(\bar y_{\text{sin}}+d)+(1-\pi)(\bar y_{\text{sin}}+q)=\bar y_{\text{sin}}+\n{1}{\pi d+(1-\pi)q}$$
1 abajo | lo que cambió el lugar entero
:::
Se resta $\bar y_{\text{sin}}$. **Queda probado (b).**
:::cuenta La ciudad entera
$0.5\cdot6+0.5\cdot(-3)=1.5$ puntos.
:::
### 3. La resta de adentro
$\bar y_{\text{con}}-\bar y_{\text{vec}}=(\bar y_{\text{sin}}+d)-(\bar y_{\text{sin}}+q)$. El control se cancela y queda $d-q$. **Queda probado (c).**
:::cuenta Lo que diría un sorteo común
$46-37=9$ puntos, seis veces el efecto en la ciudad.
:::

## Un ejemplo resuelto
Sesenta ciudades. En 30 se ofrece un curso a la mitad de los jóvenes que buscan empleo. En las otras 30, nada. Cifras inventadas.

| Grupo | Trabaja | Frente a las ciudades sin curso |
|:--|--:|--:|
| Tomaron el curso | 46 % | 6 |
| Vecinos sin curso | 37 % | −3 |
| Ciudades sin curso | 40 % | |

En una ciudad con 1000 jóvenes, 500 toman el curso:

- **Con la resta de adentro:** 9 % de 500 son 45 empleos.
- **Contando a todos:** $1.5\,\%$ de 1000 son **15 empleos**. Los otros 30 cambiaron de dueño o nunca existieron.

**Pasó de verdad.** En Francia se sorteó así una ayuda para buscar empleo, en 235 zonas y con 0, 25, 50, 75 o 100 % de los jóvenes. A los ocho meses los participantes tenían más empleo estable. Parte de esa ganancia salió de quienes no participaron, sobre todo donde había poco trabajo, y no duró. El beneficio total fue muy pequeño.

**Cuántos lugares y qué parte.** Para medir los dos efectos con la misma precisión conviene dar el programa a la mitad de cada lugar, y dejar sin nada entre 41 y 50 % de los lugares. Cuanto más se parezca la gente de un mismo lugar, más cerca de la mitad. Usar varias proporciones permite ver si el derrame crece con la cobertura, a cambio de menos precisión.

## Problemas
### Efecto en los vecinos
En los pueblos con programa, quienes lo recibieron tienen un puntaje de 70 y sus vecinos, 64. En los pueblos sin programa el puntaje es 60. ¿Cuánto les cambió a los vecinos?
:::respuesta 4
Correcto.
:::
:::si 6
Esa es la resta dentro del pueblo.
:::
:::si 10
Ese es el efecto en quienes lo recibieron.
:::
:::pista
¿Con quién se compara a los vecinos?
:::
:::solución
$64-60=4$.
:::
### Efecto en el pueblo
Quienes reciben el programa ganan 10 puntos y sus vecinos, 4. Lo recibe el 25 % de cada pueblo. ¿Cuánto sube el promedio del pueblo?
:::respuesta 5.5
Correcto.
:::
:::si 2.5
Contaste solo a quienes lo recibieron. Los vecinos también mejoraron.
:::
:::si 7
Promediaste 10 y 4 como si fueran mitad y mitad.
:::
:::pista
Una cuarta parte gana 10 y tres cuartas partes, 4.
:::
:::solución
$0.25\cdot10+0.75\cdot4=5.5$.
:::
### Efecto por participante
Un curso le sube el ingreso en 80 soles a quien lo toma y se lo baja en 10 a cada vecino. Lo toma el 20 % de la zona. ¿Cuántos soles gana la zona por cada persona que toma el curso?
:::respuesta 40
Correcto. Por cada participante hay cuatro vecinos que pierden 10.
:::
:::si 80
Es lo que gana el participante. Faltan los vecinos.
:::
:::si 70
Restaste a un solo vecino. Por cada participante hay cuatro.
:::
:::si 8
Ese es el cambio promedio por habitante. Falta dividir entre la parte que participa.
:::
:::pista
Si toma el curso una de cada cinco personas, ¿cuántos vecinos hay por participante?
:::
:::solución
$80-4\cdot10=40$. También sale con $(0.2\cdot80-0.8\cdot10)/0.2$. Esta es la cifra que va en un análisis de costos.
:::
### Qué se sortea
Quieres saber si un subsidio a negocios le quita clientes a los negocios vecinos. ¿Qué haces?
:::opciones
- Sorteas mercados y, en los elegidos, qué negocios lo reciben :: Correcto. Los negocios vecinos se comparan con los de mercados donde no hubo subsidio.
- Sorteas negocios en todos los mercados :: Verías la diferencia, pero no si subió uno o bajó el otro.
- Das el subsidio a todos los negocios de los mercados elegidos :: Mides el efecto total. No quedan vecinos sin subsidio para ver a quién le quitó.
:::
:::pista
Hacen falta tres grupos.
:::
:::solución
La primera.
:::
### Explicarlo a quien financia
El programa muestra 9 puntos entre participantes y no participantes de la misma ciudad. Explica en tres frases por qué no se puede multiplicar por el número de participantes.
:::pista
¿Qué les pasó a los que no participaron?
:::
:::solución
Los no participantes compiten por los mismos empleos. Si unos consiguen un puesto que habría sido de otros, la diferencia crece por los dos lados sin que haya más empleo. Hay que comparar la ciudad entera con ciudades donde no hubo curso.
:::

## Cuándo no vale
- **El derrame cruza de un lugar a otro.** Los precios, las redes sociales y la gente que se muda llegan lejos. Los lugares deben estar separados.
- **Pocos lugares.** Cuenta el número de lugares, no de personas: ve [[pocos-tratados|pocos lugares con programa]].
- **Cuando el programa crezca, el derrame puede cambiar.** Con el 10 % de cobertura casi no se nota la competencia. Con el 80 %, sí: ve [[escala|paso a gran escala]].

## En R
```r
con <- 46; vec <- 37; sin <- 40; pi_lugar <- 0.5
d <- con - sin; q <- vec - sin
c(directo = d, derrame = q, adentro = con - vec, total = pi_lugar * d + (1 - pi_lugar) * q)
# Con la base: una fila por persona, errores por ciudad
# lm(empleo ~ participante + vecino, data = base)
```

## Para el informe
:::anota
"Los participantes ganaron 6 puntos de empleo, y {1:quienes no participaron perdieron 3}. En {2:la ciudad completa el aumento fue de 1.5 puntos}. {3:El costo por empleo se calcula con esta última cifra}."
1 arriba | lo que casi ningún informe mide
2 abajo | lo que le importa a quien gobierna
3 abajo | evita que el programa parezca barato
:::

## Dónde leerlo
- Baird, Bohren, McIntosh y Özler, <a href="https://economics.sas.upenn.edu/sites/default/files/filevault/SSRN%2016_025%20version%202.pdf" target="_blank" rel="noreferrer">Optimal design of experiments in the presence of interference</a>, en inglés. Trata cuántos lugares y qué proporción.
- Crépon y coautores, 2012, <a href="https://www.nber.org/papers/w18597" target="_blank" rel="noreferrer">estudio de Francia</a>, en inglés. Para esta ficha se leyó solo el resumen.

## Explícalo sin mirar
1. Qué tres grupos quedan después de los dos sorteos.
1. Por qué la resta dentro del lugar exagera cuando el vecino pierde.
1. Cómo se calcula el efecto en el lugar entero.
1. Por qué hacen falta lugares donde no se haga nada.
