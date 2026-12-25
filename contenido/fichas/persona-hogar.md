---
en: within-household selection
simbolos: [M_i]
alias: [selección dentro del hogar, persona por hogar, tabla de Kish, Kish, último cumpleaños, próximo cumpleaños, informante, adulto del hogar, quién contesta, within-household selection]
preguntas: ["¿A quién entrevisto dentro de la casa?", "¿Por qué el peso depende del tamaño del hogar?", "¿Puedo entrevistar a quien abre la puerta?"]
respuesta: "Es el sorteo de un adulto dentro de cada vivienda. Quien vive con más adultos tiene menos oportunidad de salir, y por eso su respuesta pesa más."
formula: |
  $$w=\n{1}{\frac{N}{n}}\cdot\n{2}{M_i}$$
  1 abajo | cuántos hogares representa el suyo
  2 arriba | cuántos adultos viven en su hogar
  lee | el peso del hogar, por los adultos entre los que se sorteó.
figura: persona-hogar
apuesta:
  p: "Sorteas casas y entrevistas a un adulto en cada una. Promedias las respuestas tal cual. ¿A quién le estás dando voz de más?"
  o: [A quienes viven solos, "A quienes viven en hogares grandes", "A nadie: cada casa salió por sorteo"]
  x: "Quien vive solo sale seguro si sale su casa. En una casa de cuatro adultos, cada uno sale una de cada cuatro veces, y en tu promedio pesa igual que el que vive solo."
confunde:
  - [peso, "**\"Sorteé las casas, así que todas las personas pesan igual.\"** Es falso. Todos los hogares pesan igual. Las personas no, porque dentro de cada uno hubo un segundo sorteo entre distinta cantidad de adultos."]
---
## Notación
Cuatro casas con 1, 1, 2 y 4 adultos: ocho en total. Preguntas quién usa la posta. En las dos primeras, nadie. En la tercera, 1 de 2. En la cuarta, 3 de 4.

:::anota
$$\bar Y=\frac{0+0+1+\n{1}{3}}{\n{2}{1+1+2+4}}=\n{3}{0.5}$$
1 arriba | usan la posta en la casa grande
2 abajo | todos los adultos
3 arriba | la mitad de las personas
:::

- $M_i$ | **Cuántos adultos viven en el hogar $i$.** | $1,1,2,4$
- $\bar M$ | **Adultos por hogar, en promedio.** | $2$
- $\bar Y_i$ | **El promedio dentro del hogar $i$.** Aquí, qué parte usa la posta. | $0,0,0.5,0.75$
- $\bar Y$ | **El promedio de todas las personas.** Lo que buscas. | $0.5$
- $\bar y$ | **El promedio de tu muestra sin pesos,** con una persona por hogar. |
- $CV_M$ | **Coeficiente de variación** de $M_i$: su desviación estándar entre su promedio. | $0.61$

### Símbolos de fichas anteriores
- $N,\;n$ | **Hogares** en la población y en la muestra. | $4,\;2$
- $w$ | **Peso:** uno entre la probabilidad de salir. |
- $\operatorname{Cov}$ | **Covarianza** entre dos números de cada hogar, dividiendo entre $N$. |
- $E$ | **Esperanza:** el promedio de todas las muestras posibles. |

## Definición y supuestos
La selección tiene dos sorteos: el hogar entre todos los hogares, y una persona entre los adultos de ese hogar.
:::anota
$$P(\text{sale la persona})=\n{1}{\frac nN}\cdot\n{2}{\frac1{M_i}}$$
1 abajo | que salga su casa
2 arriba | que salga ella y no otro de la casa
:::

Se supone que:
1. Los hogares salen con la misma probabilidad.
1. Dentro del hogar, el sorteo es parejo entre todos los adultos, estén o no en ese momento.
1. $M_i$ se pregunta y se anota bien.
1. Se entrevista a la persona sorteada y no a otra.

**Tres maneras de sortear.** La tableta elige al azar de una lista de adultos: es la más limpia. La **tabla de Kish** hace lo mismo en papel. El **último cumpleaños** pregunta quién cumplió años más recientemente: es rápido, y se equivoca cuando quien abre la puerta dice "yo".

## Teorema
### a. Peso
:::anota
$$w=\frac Nn\,\n{1}{M_i}$$
1 arriba | vivir con más gente baja tu probabilidad y sube tu peso
:::
### b. Error de no ponderar
:::anota
$$E(\bar y)-\bar Y=-\frac{\n{1}{\operatorname{Cov}(M,\bar Y_i)}}{\n{2}{\bar M}}$$
1 arriba | si los hogares grandes son distintos
2 abajo | adultos por hogar
:::
Si el tamaño del hogar no tiene relación con lo que mides, no hay sesgo.
### c. Precio de ponderar
El efecto de los pesos desiguales en la varianza es
:::anota
$$\n{1}{1}+\n{2}{CV_M^2}$$
1 abajo | sin diferencias entre hogares
2 arriba | qué tan dispares son los tamaños
:::

## Demostración
**El plan.** Los dos sorteos se multiplican y dan el peso. Después se mira qué estima el promedio sin pesos: da un voto a cada hogar. Al compararlo con el promedio de las personas aparece la covarianza. El último paso usa la fórmula de Kish para pesos desiguales.

### 1. Dos sorteos seguidos
La casa sale con probabilidad $n/N$. Si salió, la persona sale con probabilidad $1/M_i$. Se multiplican, y el peso es uno entre el resultado. **Queda probado (a).**
:::usa condicional
La probabilidad de que pasen dos cosas seguidas es la de la primera por la de la segunda, dado que pasó la primera.
:::
:::cuenta En las cuatro casas
Con $n=2$, la casa sale una de cada dos veces. Quien vive solo pesa $2\cdot1=2$. Quien vive en la de cuatro pesa $2\cdot4=8$.
:::
### 2. Lo que estima el promedio sin pesos
De cada hogar elegido sale una persona al azar, que en promedio da $\bar Y_i$. Y todos los hogares salen con la misma probabilidad:
:::anota
$$E(\bar y)=\n{1}{\frac1N\sum_{i=1}^N}\n{2}{\bar Y_i}$$
1 abajo | un voto por hogar
2 arriba | su promedio interno
:::
:::cuenta En las cuatro casas
$(0+0+0.5+0.75)/4=0.3125$. La mitad de la gente usa la posta y el promedio sin pesos diría 31 %.
:::
### 3. La diferencia es una covarianza
El promedio de las personas pesa a cada hogar por su tamaño. Usa que el promedio de un producto es la covarianza más el producto de los promedios:
:::anota
$$\bar Y=\frac{\sum M_i\bar Y_i}{\sum M_i}=\frac{\n{1}{\operatorname{Cov}(M,\bar Y_i)}+\bar M\,E(\bar y)}{\n{2}{\bar M}}$$
1 arriba | lo que se pierde al no ponderar
2 abajo | arriba y abajo se dividió entre $N$
:::
Pasa $E(\bar y)$ al otro lado. **Queda probado (b).**
:::usa covarianza a
$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y)$.
:::
:::cuenta En las cuatro casas
$\operatorname{Cov}=\tfrac{0+0+1+3}4-2\cdot0.3125=0.375$. El sesgo es $-0.375/2=-0.1875$, y en efecto $0.3125-0.5=-0.1875$.
:::
### 4. Precio en la varianza
La fórmula de Kish compara la suma de los pesos al cuadrado con el cuadrado de la suma. Con pesos proporcionales a $M_i$ queda
:::anota
$$\frac{\n{1}{\overline{M^2}}}{\n{2}{\bar M^2}}=\frac{\bar M^2+V(M)}{\bar M^2}=1+CV_M^2$$
1 arriba | promedio de los cuadrados
2 abajo | cuadrado del promedio
:::
**Queda probado (c).**
:::usa desiguales ficha
Los pesos desiguales multiplican la varianza por $n\sum w^2/(\sum w)^2$.
:::
:::cuenta En las cuatro casas
$\overline{M^2}=(1+1+4+16)/4=5.5$ y $\bar M^2=4$. El efecto es $5.5/4=1.375$: la varianza sube 37.5 %.
:::

## Un ejemplo resuelto
Una encuesta entrevista a un adulto en cada uno de 1200 hogares y pregunta si usó la posta este año.

| Adultos en el hogar | Entrevistas | Usó la posta | Personas que pesan |
|:--|:--|:--|:--|
| 1 | 200 | 20 % | 200 |
| 2 | 500 | 40 % | 1000 |
| 3 | 300 | 50 % | 900 |
| 4 | 200 | 60 % | 800 |

**Sin pesos:** $(40+200+150+120)/1200=42.5\,\%$.
:::anota
$$\frac{\n{1}{200}\cdot20+\n{2}{1000}\cdot40+900\cdot50+800\cdot60}{\n{3}{2900}}=47.2\,\%$$
1 arriba | 200 personas por 1 adulto
2 abajo | 500 personas por 2 adultos
3 abajo | la suma de los pesos
:::
Los hogares grandes usan más la posta, y sin pesos contaban de menos. El efecto de estos pesos es 1.16: el margen crece $\sqrt{1.16}=1.08$ veces. **Se cambian 5 puntos de sesgo por un margen 8 % más ancho.**

## Problemas
### Peso de una persona
Se sortean hogares: cada uno representa a 500. Una entrevistada vive con otros dos adultos. ¿Cuál es su peso?
:::respuesta 1500 personas
Correcto. Son tres adultos contándola a ella.
:::
:::si 500
Ese es el peso de su hogar. Dentro se sorteó entre tres.
:::
:::si 1000
Contaste a los otros dos. Ella también entró al sorteo.
:::
:::si 166.7
Dividiste. Tener menos oportunidad de salir sube el peso.
:::
:::pista
¿Entre cuántos adultos se hizo el sorteo de la casa?
:::
:::solución
$$500\cdot3=1500$$
:::
### Promedio con y sin pesos
Tres personas dicen cuántas horas ven televisión por semana: 30, 20 y 10. En sus hogares hay 1, 2 y 5 adultos. Los hogares pesan igual. ¿Cuál es el promedio de las personas?
:::respuesta 15 horas
Correcto.
:::
:::si 20
Ese es el promedio sin pesos: un voto por hogar.
:::
:::si 24.7
Los pesos quedaron al revés. Quien vive con más adultos pesa más.
:::
:::pista
Pesos 1, 2 y 5. Suman 8.
:::
:::solución
:::anota
$$\frac{1\cdot30+2\cdot20+\n{1}{5}\cdot10}{\n{2}{8}}=15$$
1 arriba | representa a cinco adultos
2 abajo | la suma de los pesos
:::
:::
### Quien abre la puerta
El equipo entrevistó a quien abría la puerta, "para no perder tiempo". ¿Qué se hace con esa base?
:::opciones
- Decir que no hubo sorteo dentro del hogar y revisar el perfil contra el censo :: Correcto. No se conoce la probabilidad de cada persona, así que multiplicar por los adultos no arregla nada.
- Multiplicar el peso por el número de adultos :: Eso corrige un sorteo parejo. Aquí salió quien estaba en casa, casi siempre las mismas clases de personas.
- Nada, porque los hogares sí se sortearon :: Los hogares representan bien a los hogares. Las personas entrevistadas son las que están en casa a esa hora.
:::
:::pista
¿Qué probabilidad tenía de salir alguien que trabaja todo el día?
:::
:::solución
La primera.
:::
### Preguntas sobre el hogar
En la misma encuesta preguntas si la vivienda tiene desagüe. ¿Qué peso usas para el porcentaje de hogares con desagüe?
:::opciones
- El del hogar, sin multiplicar por los adultos :: Correcto. La unidad es el hogar y dentro no hizo falta sortear nada.
- El de la persona, porque contestó una persona :: Daría el porcentaje de adultos que viven con desagüe, que es otro dato.
- Ninguno, porque es una respuesta de sí o no :: El tipo de respuesta no cambia el peso.
:::
:::pista
¿De qué quieres el porcentaje: de hogares o de personas?
:::
:::solución
La primera. Por eso una base suele traer dos pesos: uno de hogares y otro de personas.
:::

## Cuándo no vale
- **El sorteo no se cumplió.** Si la persona elegida no está y se toma a otra, la probabilidad deja de ser $1/M_i$. Se vuelve otro día.
- **El registro de adultos está mal.** En algunos hogares se omite a jóvenes, a trabajadoras del hogar o a quien está de viaje.
- **El sorteo también espanta.** En un experimento por teléfono, el 37 % de los hogares abandonó con la tabla de Kish y entre 32 y 34 % con los cumpleaños. Un método exacto que nadie completa tampoco sirve.
- **Un hogar enorme** puede dar un peso muy alto. Suele ponerse un tope, por ejemplo 4 o 5 adultos, y se declara.

## En R
```r
a <- data.frame(adultos = 1:4, n = c(200, 500, 300, 200), usa = c(.20, .40, .50, .60))
with(a, c(sin = weighted.mean(usa, n), con = weighted.mean(usa, n * adultos)))   # 0.425 0.472
w <- rep(a$adultos, a$n)
length(w) * sum(w^2) / sum(w)^2                                                  # 1.16
```

## Para el informe
:::anota
"En cada vivienda se sorteó {1:un adulto con la tableta, a partir de la lista de residentes}. Los resultados de personas usan {2:un peso que incluye el número de adultos del hogar}."
1 arriba | cómo se eligió
2 abajo | qué peso va con qué resultado
:::

## Dónde leerlo
- @lohr(5.3) y @lohr(7.2) explican los pesos cuando hay más de un sorteo.
- <a href="https://ccsg.isr.umich.edu/chapters/data-collection/face-to-face-surveys/appendix-c" target="_blank" rel="noreferrer">Guías CCSG, apéndice C</a>, en inglés, muestran la tabla de Kish.

## Explícalo sin mirar
1. Por qué quien vive con más adultos pesa más.
1. Cuándo el promedio sin pesos no tiene sesgo.
1. Por qué no sirve entrevistar a quien abre la puerta.
1. Por qué una base trae un peso de hogar y otro de persona.
:::modelo Por qué quien vive con más adultos pesa más.
La casa sale con la misma probabilidad que las demás. Pero dentro solo se entrevista a uno. En una casa de cuatro, cada uno sale una de cada cuatro veces, así que el entrevistado representa también a los otros tres.
- Hay dos sorteos: la casa y la persona.
- El segundo depende de cuántos adultos hay.
- El peso es uno entre la probabilidad.
falta | Decir solo que su hogar es más grande. Falta el sorteo de adentro.
:::
