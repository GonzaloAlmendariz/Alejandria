---
en: case-control study
simbolos: ["f_1", "f_0"]
alias: [casos y controles, estudio de casos y controles, case-control, estudio retrospectivo, controles, case-cohort, razón de momios de exposición, estudio de cohorte, cohorte]
preguntas: ["El problema es muy raro. ¿Tengo que seguir a miles de personas?", "Junté 100 enfermos y 100 sanos. ¿Puedo decir qué porcentaje de los expuestos enferma?"]
respuesta: "Se reúne a quienes tuvieron el problema y a otros que no, y se mira atrás qué los distingue. La razón de momios sale bien; los porcentajes de riesgo, no."
formula: |
  $$\text{OR}=\frac{\n{1}{a\,d}}{\n{2}{b\,c}}$$
  1 arriba | casos expuestos por controles no expuestos
  2 abajo | controles expuestos por casos no expuestos
  lee | la razón de momios es a por d entre b por c. No depende de cuántos casos y cuántos controles se eligieron.
figura: casos-controles
apuesta:
  p: "Se estudian 140 casos y 280 controles. Si se duplican los controles, elegidos igual, ¿qué pasa con la razón de momios que se espera?"
  o: ["Queda igual", "Baja a la mitad", "Se duplica"]
  x: "Se duplican los controles expuestos y los no expuestos. Uno está abajo y el otro arriba, y se compensan."
confunde:
  - [momios-riesgo, "Allí se ve cuánto exagera la razón de momios a la de riesgos. Aquí, por qué a veces es la única que se puede calcular."]
  - [sesgo-seleccion, "**\"Elegir por el resultado siempre sesga.\"** Aquí se elige por el resultado a propósito, y la razón de momios lo aguanta. Lo que sí la daña es que la elección dependa también de la exposición."]
  - [emparejar, "Allí se buscan parecidos para comparar resultados. Un control se elige porque no tuvo el resultado."]
---
## Notación
Una enfermedad respiratoria poco común y el uso de leña para cocinar, en una población inventada de 50 000 personas.

| | Enfermó | No enfermó | Total |
|:--|--:|--:|--:|
| Con leña | 60 | 9940 | 10 000 |
| Sin leña | 80 | 39 920 | 40 000 |

- $a,\,c$ | **Los casos:** con la exposición y sin ella. | $60$ y $80$
- $b,\,d$ | **Los que no son casos:** con la exposición y sin ella. | $9940$ y $39\,920$
- $f_1$ | **La parte de los casos que entra al estudio.** Suele ser todos. | $1$
- $f_0$ | **La parte de los demás que entra como control.** | $0.0056$

### Símbolos de fichas anteriores
- $\text{RR}$ | **El riesgo relativo:** cuántas veces un riesgo es el otro. | $3$
- $\text{OR}$ | **La razón de momios.** | $3.01$

## Definición y supuestos
Hay dos maneras de estudiar esto.

**Una cohorte** parte de la exposición. Se sigue a gente con leña y sin leña y se cuenta quién enferma. Da los riesgos de cada grupo. Con 6 casos por cada mil personas, hay que seguir a miles.

**Un estudio de casos y controles** parte del resultado. Se toma a los 140 enfermos y a unos cientos de los demás, y se pregunta a todos por la leña.

1. **Los controles salen de la misma población que los casos.** Si un control hubiera enfermado, habría sido un caso del estudio.
1. **La elección no mira la exposición.** Entran todos con la misma probabilidad, usen leña o no.
1. **La exposición se averigua igual en los dos grupos,** y se refiere a antes de la enfermedad.

## Teorema
### a. La razón de momios se conserva
Si entra una parte $f_1$ de los casos y $f_0$ de los demás, la razón de momios que se espera es la de la población.
### b. Los riesgos no
La parte de enfermos entre los expuestos del estudio depende de $f_1/f_0$, es decir, de cuántos controles se eligieron.
### c. Controles de toda la población
Si los controles se sortean entre todos, hayan enfermado o no, la misma cuenta da el **riesgo relativo.**

## Demostración
**El plan.** Se escribe la tabla que se espera en el estudio, con cada celda multiplicada por su parte. Después se hace la división y se ve qué se cancela.

### 1. La tabla del estudio
Los casos quedan multiplicados por $f_1$ y los demás por $f_0$:
:::anota
$$\frac{(\n{1}{f_1}a)(\n{2}{f_0}d)}{(\n{2}{f_0}b)(\n{1}{f_1}c)}=\frac{a\,d}{b\,c}$$
1 arriba | una vez arriba y una abajo
2 abajo | también se cancela
:::
**Queda probado (a).** Hizo falta que $f_1$ fuera el mismo para $a$ y $c$, y $f_0$ el mismo para $b$ y $d$: la elección no miró la exposición.
:::cuenta Con la población inventada
$60\cdot39\,920/(9940\cdot80)=3.01$. En un estudio con 140 casos y 280 controles, de los que 56 usan leña: $60\cdot224/(56\cdot80)=3$.
:::
### 2. Los riesgos
Entre los expuestos del estudio, la parte de enfermos es
:::anota
$$\frac{f_1a}{f_1a+f_0b}=\frac{a}{a+\n{1}{(f_0/f_1)}\,b}$$
1 arriba | esto no se cancela
:::
Cambia con $f_0/f_1$. **Queda probado (b).**
:::cuenta Más controles, otro riesgo
Con 280 controles: $60/(60+56)=52$ %. Con 560: $60/(60+112)=35$ %. En la población es 0.6 %.
:::
### 3. Sorteo entre todos
Sean $n_1$ y $n_0$ los expuestos y los no expuestos de la población. Si los controles salen de todos, se esperan $f_0n_1$ expuestos y $f_0n_0$ no expuestos:
:::anota
$$\frac{(f_1a)(f_0n_0)}{(f_0n_1)(f_1c)}=\frac{\n{1}{a/n_1}}{\n{2}{c/n_0}}=\text{RR}$$
1 arriba | riesgo con la exposición
2 abajo | riesgo sin ella
:::
**Queda probado (c).** No hizo falta que la enfermedad fuera rara.
:::usa momios-riesgo
Con los controles de siempre, la razón de momios solo se parece al riesgo relativo si el resultado es poco común.
:::

## Un ejemplo resuelto
Datos inventados del estudio: 140 casos y 280 controles.

| | Casos | Controles |
|:--|--:|--:|
| Con leña | 60 | 56 |
| Sin leña | 80 | 224 |

**La razón de momios** es $60\cdot224/(56\cdot80)=3$. Como la enfermedad es rara, se lee como tres veces el riesgo.

**El margen** se calcula en logaritmos, con las cuatro celdas:
:::anota
$$\sqrt{\frac1{60}+\frac1{56}+\frac1{80}+\frac1{224}}=\n{1}{0.227}$$
1 arriba | error estándar del logaritmo
:::
El intervalo va de $3\,e^{-1.96\cdot0.227}=1.9$ a $3\,e^{1.96\cdot0.227}=4.7$.

**¿Cuántos controles por caso?** Si la exposición no tuviera efecto, la varianza sería proporcional a $1+1/m$, con $m$ controles por caso.

| Controles por caso | 1 | 2 | 4 | 10 |
|:--|--:|--:|--:|--:|
| $1+1/m$ | 2 | 1.5 | 1.25 | 1.1 |

Pasar de 1 a 4 ayuda. Más allá de 4 casi no se gana, y cada control cuesta una entrevista.

## Problemas
### Razón de momios de un estudio
De 90 alumnos que dejaron el colegio, 45 trabajaban. De 180 que siguieron, trabajaban 45. ¿Cuál es la razón de momios?
:::respuesta 3 0.01
Correcto.
:::
:::si 2
Eso divide 50 % entre 25 %, los porcentajes que trabajaban. Los momios dividen los que sí entre los que no.
:::
:::si 0.33
Está al revés: da los momios de quienes no trabajaban.
:::
:::pista
En cada grupo, los que trabajaban entre los que no.
:::
:::solución
Los momios son $45/45=1$ entre quienes dejaron y $45/135=0.333$ entre quienes siguieron. La razón es 3.
:::
### Más controles por caso
La varianza es proporcional a $1+1/m$, con $m$ controles por caso. ¿En qué porcentaje baja al pasar de 1 a 4?
:::respuesta 37.5 0.1 %
Correcto.
:::
:::si 75
Esa es la baja en unidades de $1/m$. Falta compararla con el valor inicial, que es 2.
:::
:::pista
Pasa de 2 a 1.25.
:::
:::solución
$(2-1.25)/2=37.5$ %. Si los casos se pudieran duplicar, bajaría 50 % con solo un control por caso.
:::
### Controles sorteados entre todos
Hay 120 casos y 48 estaban expuestos. Los controles son 300 personas sorteadas de toda la población, y 60 estaban expuestas. ¿Cuál es el riesgo relativo?
:::respuesta 2.67 0.01 veces
Correcto.
:::
:::si 2
Eso divide el 40 % entre el 20 %. Falta dividir expuestos entre no expuestos en cada grupo.
:::
:::pista
La misma cuenta de la razón de momios da aquí el riesgo relativo.
:::
:::solución
$(48/72)/(60/240)=0.667/0.25=2.67$. Como los controles salen de todos, es directamente un riesgo relativo.
:::
### Elección de los controles
Los casos son clientes de un banco que cayeron en una estafa por teléfono. ¿A quiénes conviene tomar como controles?
:::opciones
- A clientes del mismo banco, sorteados del padrón, que no cayeron :: Correcto. Si uno de ellos hubiera caído, estaría entre los casos.
- A personas que contestan una encuesta en la calle :: Muchas no son clientes y nunca pudieron ser un caso.
- A clientes que llamaron para agradecer una alerta de estafa :: Se eligen por algo relacionado con lo que se estudia: son más cuidadosos que el resto.
:::
:::pista
¿Quién habría sido un caso si le pasaba?
:::
:::solución
Los controles representan a la población de donde salieron los casos. El padrón es esa población.
:::
### Cambio de pregunta
Demuestra que la razón de momios de enfermar según la exposición es igual a la razón de momios de haber estado expuesto según la enfermedad.
:::pista
Escribe las dos con $a$, $b$, $c$ y $d$.
:::
:::solución
De enfermar: los expuestos tienen momios $a/b$ y los no expuestos $c/d$. La razón es $ad/(bc)$. De haber estado expuesto: los casos tienen momios $a/c$ y los demás $b/d$. La razón es $(a/c)/(b/d)=ad/(bc)$. Son iguales. Por eso se puede empezar por el resultado y responder la pregunta que importaba.
:::

## Cuándo no vale
- **Si los controles vienen de otro lugar,** por ejemplo del hospital, la diferencia puede ser de quién llega ahí: [[controles-hospital]].
- **Si los casos recuerdan mejor,** aparece una relación que no existe: [[error-exposicion]].
- **No da riesgos ni porcentajes de la población,** salvo que se sepa qué parte se tomó de cada grupo.
- **Con un resultado común,** la razón de momios exagera al riesgo relativo, a menos que los controles salgan de todos.
- **La exposición rara** pide lo contrario: una cohorte que parta de los expuestos.

## En R
```r
m <- matrix(c(60, 80, 56, 224), 2, dimnames = list(c("leña", "sin"), c("caso", "control")))
or <- m[1,1] * m[2,2] / (m[1,2] * m[2,1])             # 3
exp(log(or) + c(-1.96, 1.96) * sqrt(sum(1 / m)))      # 1.92 a 4.68
m[, 1] / rowSums(m)                                   # 0.52 y 0.26: no son riesgos
```

## Para el informe
"Se compararon 140 casos con 280 personas del mismo distrito sin la enfermedad. El uso de leña fue 3 veces más frecuente, en momios, entre los casos (IC 95 %: 1.9 a 4.7)."

## Dónde leerlo
La <a href="https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section5.html" target="_blank" rel="noreferrer">lección 3 del curso de los CDC</a> compara las tres razones y dice cuál corresponde a cada diseño. El <a href="https://www.cdc.gov/eis/field-epi-manual/chapters/analyze-interpret-data.html" target="_blank" rel="noreferrer">manual de campo</a> lo aplica a brotes. En inglés.

## Explícalo sin mirar
1. Por qué duplicar los controles no cambia la razón de momios.
1. Por qué no se puede decir qué porcentaje de los expuestos enferma.
1. Qué condición deben cumplir los controles.
:::modelo Por qué duplicar los controles no cambia la razón de momios.
Al duplicar los controles se duplican los que usan leña y los que no. En la razón de momios, unos están multiplicando abajo y los otros arriba, así que el doble se cancela. Los riesgos sí cambian, porque suman casos y controles en la misma base.
- Los dos conteos de controles crecen en la misma proporción.
- Uno está arriba y el otro abajo de la división.
- Los riesgos del estudio sí dependen de cuántos controles hay.
falta | Que los controles se elijan sin mirar la exposición.
:::
