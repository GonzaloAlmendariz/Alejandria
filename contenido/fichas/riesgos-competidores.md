---
en: competing risks, cumulative incidence function
simbolos: ["h_j", "k_j", "S_j", "I(t)"]
alias: [riesgos competidores, riesgos competitivos, competing risks, incidencia acumulada, cumulative incidence function, CIF, Fine-Gray, eventos competitivos, Kaplan-Meier con más de un evento]
preguntas: ["Algunos salieron por otra razón. ¿Los cuento como si faltaran?", "¿Qué porcentaje dejará de pagar, si otros cancelan antes?"]
respuesta: "Si otro evento impide para siempre el que se estudia, no es un dato que falta. Tratarlo así da un porcentaje más alto del que ocurre."
formula: |
  $$\n{1}{20\,\%}\;\text{y no}\;\n{2}{28\,\%}$$
  1 arriba | los que de verdad dejaron de pagar
  2 abajo | lo que dice la cuenta común
  lee | veinte por ciento, y no veintiocho.
figura: riesgos-competidores
calculadora: riesgos-competidores
apuesta:
  p: "De 100 préstamos, en dos años 20 dejaron de pagarse y 60 se cancelaron antes de tiempo. Si los cancelados se tratan como datos que faltan, ¿qué porcentaje de impago sale?"
  o: ["Más de 20 %", "20 %", "Menos de 20 %"]
  x: "La cuenta supone que los cancelados habrían seguido con el mismo riesgo que los demás."
confunde:
  - [supervivencia, "Ahí hay un solo evento, y quien falta puede tenerlo después. Aquí el otro evento lo hace imposible."]
  - [cox, "**\"El efecto en el riesgo es el efecto en el porcentaje.\"** Con dos eventos puede no serlo. Una variable puede subir el porcentaje de impago solo porque reduce las cancelaciones."]
---
## Notación
100 préstamos seguidos por dos años. Cada uno puede dejar de pagarse, cancelarse antes de tiempo o seguir activo. Son datos inventados.

| Año | Activos al empezar | Impagos | Cancelados |
|--:|--:|--:|--:|
| 1 | 100 | 10 | 40 |
| 2 | 50 | 10 | 20 |

- $h_j$ | **El riesgo de impago en el año $j$,** entre los activos. | $0.1$ y $0.2$
- $k_j$ | **El riesgo de cancelar en el año $j$,** entre los activos. | $0.4$ y $0.4$
- $S_j$ | **La parte que sigue activa** al terminar el año $j$. $S_0=1$. | $0.5$ y $0.2$
- $I(t)$ | **La incidencia acumulada:** la parte que ya dejó de pagar al año $t$. | $0.1$ y $0.2$
- $t$ | **El último año que se mira.** | $2$

## Definición y supuestos
Dos eventos **compiten** si uno impide el otro. Un préstamo cancelado ya no puede dejar de pagarse.

Se supone que:
1. Se sabe por qué salió cada uno.
1. En cada año ocurre a lo más uno de los dos eventos.
1. Si alguien falta por otra causa, como el fin del estudio, no es por su riesgo. En la tabla no falta nadie.

**La cuenta común** trata al cancelado como un dato que falta y calcula $1-(1-h_1)(1-h_2)$. Responde otra pregunta: cuánto impago habría **si nadie pudiera cancelar.**

## Teorema
### a. Incidencia acumulada
:::anota
$$I(t)=\sum_{j=1}^{t}\n{1}{S_{j-1}}\cdot\n{2}{h_j}$$
1 abajo | los que llegaron activos a ese año
2 arriba | y dejaron de pagar en él
:::
### b. Todo suma 1
Impagos, cancelados y activos suman 1 en cualquier año.
### c. La cuenta común exagera
$$1-\prod_{j=1}^{t}(1-h_j)\;\ge\;I(t)$$

## Demostración
**El plan.** Se sigue a los que están activos, año por año. Para (c), se escribe la cuenta común con la misma forma y se compara término a término.

### 1. Sumar por años
Para dejar de pagar en el año $j$ hay que llegar activo, que pasa con probabilidad $S_{j-1}$, y dejar de pagar entonces, $h_j$. Nadie lo hace dos veces, así que los años se suman. **Queda probado (a).**
:::usa condicional
La probabilidad de que pasen las dos cosas es una por la otra dada la primera.
:::
:::cuenta Los préstamos
$1\cdot0.1+0.5\cdot0.2=0.2$. Son los 20 de 100.
:::
### 2. Nada se pierde
En cada año, los activos se reparten en tres: $S_{j-1}=S_{j-1}h_j+S_{j-1}k_j+S_j$. Al sumar los años, los $S$ del medio se cancelan y queda $1=I(t)+\text{cancelados}+S_t$. **Queda probado (b).**
:::cuenta Los tres grupos
$0.2+0.6+0.2=1$.
:::
### 3. La cuenta común tiene la misma forma
Sea $G_j=(1-h_1)\cdots(1-h_j)$. La cuenta común es $1-G_t=\sum G_{j-1}h_j$, por el mismo paso 2 sin cancelaciones. Y los activos son $S_j=(1-h_1-k_1)\cdots(1-h_j-k_j)$. Cada factor es menor o igual que el de $G_j$, así que $S_{j-1}\le G_{j-1}$. Cada término de $I(t)$ es menor o igual. **Queda probado (c).**
:::cuenta La diferencia
$G_1=0.9$ y $S_1=0.5$. La cuenta común usa $0.1+0.9\cdot0.2=0.28$. La correcta, $0.1+0.5\cdot0.2=0.20$.
:::

## Un ejemplo resuelto
Una caja quiere saber cuántos de cada 100 préstamos nuevos no se pagarán en dos años.

:::anota
$$\n{1}{1-0.9\cdot0.8}=28\,\%\qquad\n{2}{0.1+0.5\cdot0.2}=20\,\%$$
1 arriba | como si nadie pudiera cancelar
2 abajo | lo que ocurre
:::

**Con 28 % reservaría dinero de más.** Los 60 que cancelaron nunca van a dejar de pagar.

**Lo mismo con las cancelaciones:** la cuenta común da $1-0.6\cdot0.6=64\,\%$, y fueron 60. Las dos juntas suman 92 %, cuando solo salieron 80 de 100. Esa suma es una buena alarma.

**¿Alguna vez sirve la otra cuenta?** Cuando se pregunta por el riesgo en sí: "¿un préstamo activo es más peligroso en el segundo año?". Ahí se comparan los riesgos, 10 y 20 %, sin acumular.

## Problemas
### Porcentaje real
De 200 alumnos, el primer año 20 abandonan y 80 se trasladan. De los 100 que quedan, 20 abandonan el segundo año. ¿Qué porcentaje de los 200 abandonó?
:::respuesta 20 0.2 %
Correcto.
:::
:::si 28
Esa es la cuenta que trata al traslado como un dato que falta: $1-0.9\cdot0.8$.
:::
:::si 30
Sumaste 10 y 20 %, que tienen bases distintas.
:::
:::pista
¿Cuántos abandonaron en total?
:::
:::solución
$(20+20)/200=20\,\%$.
:::
### Aporte de un año
Al empezar el tercer año sigue activo el 60 %. El riesgo de impago ese año es 10 % entre los activos. ¿Cuántos puntos agrega el año a la incidencia acumulada?
:::respuesta 6 0.05 puntos
Correcto.
:::
:::si 10
Ese es el riesgo entre los activos. Solo el 60 % llegó.
:::
:::si 4
Multiplicaste por los que ya salieron.
:::
:::pista
$0.6\cdot0.1$.
:::
:::solución
6 puntos.
:::
### Edad y un programa
Un programa previene caídas en personas de más de 85 años. En el grupo con programa hay más caídas acumuladas en cinco años y también menos muertes. El riesgo de caer de una persona viva es el mismo en los dos grupos. ¿Qué pasó?
:::opciones
- Viven más y por eso tienen más tiempo para caerse :: Correcto. Subió el porcentaje sin que subiera el riesgo.
- El programa causa caídas :: El riesgo de una persona viva no cambió.
- Un error en los datos :: Es lo que se espera cuando cambia el evento que compite.
:::
:::pista
¿Quién ya no puede caerse?
:::
:::solución
Se informan los dos eventos juntos, caídas y muertes. Mirar uno solo engaña.
:::
### Cuándo coinciden
Demuestra que la cuenta común y la incidencia acumulada son iguales si nadie tiene el otro evento.
:::pista
¿Cuánto vale cada $k_j$?
:::
:::solución
Con todos los $k_j=0$, los activos son $S_j=(1-h_1)\cdots(1-h_j)$, que es $G_j$. Los términos de las dos sumas son los mismos. La diferencia nace solo del evento que compite, y crece con él.
:::

## Cuándo no vale
- **Si el otro evento no impide el primero,** no compiten. Quien cambió de trabajo todavía puede enfermarse.
- **Si quien sale por fin del estudio** podría tener el evento después, eso sí es un dato que falta, y se trata como en [[supervivencia]].
- **Para saber si una variable cambia el riesgo** se modela cada evento por separado. Para predecir el porcentaje, se usa el modelo de Fine y Gray. Conviene mostrar los dos.
- **Cuando el otro evento es raro,** la diferencia es mínima.

## En R
```r
h <- c(.1, .2); k <- c(.4, .4)
S <- cumprod(1 - h - k); llega <- c(1, S[1])
sum(llega * h); 1 - prod(1 - h)                      # 0.20 y 0.28
sum(llega * k); 1 - prod(1 - k)                      # 0.60 y 0.64
# cmprsk::cuminc(tiempo, causa) calcula la incidencia acumulada de cada evento
```

## Para el informe
"En dos años dejó de pagarse el 20 % de los préstamos, y el 60 % se canceló antes de tiempo. La cancelación se trató como un evento que impide el impago."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4741409" target="_blank" rel="noreferrer">Austin, Lee y Fine</a> lo explican con 16 mil pacientes: la cuenta común daba 43 % de muertes por una causa, y la correcta 36.8 %. En inglés.

## Explícalo sin mirar
1. Cuándo dos eventos compiten.
1. Qué supone en secreto la cuenta común.
1. Qué deben sumar todos los porcentajes.
:::modelo Qué supone en secreto la cuenta común.
Trata a quien salió por el otro evento como si solo se le hubiera perdido la pista. Supone que seguiría expuesto al mismo riesgo que los que quedan. Eso describe un mundo donde el otro evento no existe. En el mundo real esos casos ya no pueden tener el evento, y el porcentaje es menor.
- Los que salieron siguen en riesgo.
- Es un mundo sin el otro evento.
- Da un porcentaje igual o mayor que el real.
falta | Decir que la diferencia se debe a una muestra chica.
:::
