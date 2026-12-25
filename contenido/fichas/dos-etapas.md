---
en: two-stage sampling and probability proportional to size
simbolos: [PPS, PPT]
alias: [bietápico, dos etapas, muestreo bietápico, probabilidad proporcional al tamaño, PPT, PPS, proporcional al tamaño, two-stage sampling, multietápico, muestra autoponderada, self-weighting, medida de tamaño, unidad secundaria de muestreo, USM, SSU, selección dentro del hogar]
preguntas: ["Sorteé aulas según su tamaño, ¿tengo que ponderar?", "¿Cómo sorteo colegios y luego alumnos?", "¿Qué es una muestra autoponderada?"]
respuesta: "Sorteas grupos dándole más opciones al más grande, y en cada uno eliges el mismo número de personas. Las dos cosas se cancelan y todos pesan igual."
formula: |
  $$\pi_i=\n{1}{\frac{c\,M_g}M}\cdot\n{2}{\frac b{M_g}}=\n{3}{\frac{cb}M}$$
  1 arriba | que salga su aula: la grande sale más
  2 abajo | que salga él: en la grande hay más competencia
  3 arriba | $M_g$ se cancela: todos igual
  lee | la probabilidad del aula por la del alumno dentro de ella da lo mismo para todos.
figura: dos-etapas
calculadora: dos-etapas
apuesta:
  p: "Sorteaste las aulas en proporción a su tamaño y encuestaste a todos los alumnos de cada una. ¿Necesitas pesos?"
  o: ["Sí", "No, el sorteo según tamaño ya equilibra todo", "Solo si alguien no respondió"]
  x: "El aula grande sale más seguido y además trae más alumnos: cuenta dos veces. Se cancela solo si eliges el mismo número en cada aula."
confunde:
  - [conglomerados, "**\"Si las aulas se sortean según su tamaño, ya no hacen falta pesos.\"** Es falso si encuestas a todos los de cada aula. Los pesos se igualan cuando eliges el mismo número en cada una. En la otra ficha encuestas a todos los del grupo. Aquí haces un segundo sorteo adentro."]
  - [horvitz, "El sorteo según tamaño es un caso de probabilidades desiguales."]
---
## Notación
Cuatro aulas de 40, 30, 20 y 10 alumnos. Se elige una, y en ella a 5 alumnos.
:::anota
$$\n{1}{p}_{\n{2}{g}}=\frac{\n{3}{M_g}}{\n{4}{M}}$$
1 arriba | probabilidad de que salga
2 abajo | qué aula
3 arriba | los alumnos de esa aula
4 abajo | los de todas
:::
- $M_g$ | **El tamaño del grupo $g$.** | $40,30,20,10$
- $M=\sum_gM_g$ | **El total de personas.** | $100$
- $c,\;b$ | **Grupos que eliges y personas en cada uno.** | $1$ y $5$
- $p_g=M_g/M$ | **La probabilidad del grupo en cada extracción.** | $0.4,\,0.3,\,0.2,\,0.1$
- $\bar y_{\mathcal Ug}$ | **El promedio real del grupo.** |
- $S_g^2$ | **La varianza dentro del grupo.** |
- $\bar y_g$ | **El promedio de tus $b$ entrevistas** en ese grupo. |
- $\bar y$ | **El promedio de todas tus entrevistas.** |
- $G,\;\bar y_G$ | **El grupo que salga** y el promedio de tu muestra en él. Con mayúscula, todavía no se sabe cuál es. |
- $V_1,\;V_2$ | **Las dos partes de la varianza:** por los grupos que salen y por las personas que salen. |

### Símbolos de fichas anteriores
- $\bar y_{\mathcal U}$ | **El promedio real de todos.** |

## Definición y supuestos
Pon a los 100 alumnos en fila, aula por aula, y señala un punto al azar. El aula donde cae es la que sale:
:::boceto fila 40 30 20 10

**Dos etapas:** primero se sortean grupos, las unidades primarias, y después personas dentro de los que salieron, las **unidades secundarias de muestreo** (USM, *secondary sampling units*). **Proporcional al tamaño:** la probabilidad de un grupo es proporcional a $M_g$.

Para (b) y (c) se supone que:
1. Haces $c$ extracciones de grupos, con reemplazo y probabilidades $p_g$.
1. En cada extracción eliges $b$ personas con muestra simple. Si un grupo sale dos veces, se eligen de nuevo.
1. $M_g$ es el tamaño real y $b\le M_g$.

En la práctica se sortea sin reemplazo. Si visitas pocos grupos de muchos, la diferencia es chica y el error real suele ser algo menor.

## Teorema
### a. Pesos iguales
:::anota
$$\pi_i=\frac{c\,\n{1}{M_g}}M\cdot\frac b{\n{2}{M_g}}=\frac{cb}M$$
1 arriba | un aula del doble sale el doble
2 abajo | y adentro te toca la mitad
:::
### b. Promedio simple insesgado
:::anota
$$E(\n{1}{\bar y})=\n{2}{\bar y_{\mathcal U}}$$
1 arriba | el promedio de tus entrevistas, sin pesos
2 abajo | el de todos los alumnos
:::
### c. Dos fuentes de error
:::anota
$$V(\bar y)=\n{1}{\frac1c}\Bigl[\n{2}{V_1}+\n{3}{V_2}\Bigr]$$
1 arriba | más aulas bajan todo
2 abajo | qué aulas te tocaron
3 arriba | qué alumnos te tocaron adentro
:::
$V_1=\sum_gp_g(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2$ viene de qué grupos salen, y $V_2=\sum_gp_g\bigl(1-\tfrac b{M_g}\bigr)\tfrac{S_g^2}b$, de qué personas.

## Demostración
**El plan.** Un grupo grande sale más seguido, pero cada uno de sus miembros tiene menos opciones adentro. Al multiplicar las dos probabilidades el tamaño se cancela, y eso da (a). Para lo demás se mira una sola extracción y se separa qué grupo salió de a quién se eligió. Al final se promedian las $c$ extracciones.

### 1. Cancelación del tamaño
En $c$ extracciones, el número esperado de veces que sale el grupo es $cM_g/M$. Si sale, cada persona entra con $b/M_g$. Al multiplicar, $M_g$ se cancela:
:::anota
$$\n{1}{\frac{40}{100}\cdot\frac5{40}}=0.05=\n{2}{\frac{10}{100}\cdot\frac5{10}}$$
1 arriba | aula de 40: sale mucho, pero elige a 5 de 40
2 abajo | aula de 10: sale poco, pero elige a la mitad
:::
**Queda probado (a).** Sin reemplazo es la probabilidad de inclusión, si ningún $cM_g/M$ pasa de 1.
:::usa inclusion ficha
Dos etapas: se multiplican las probabilidades.
:::
:::cuenta 5 alumnos de 100
En las cuatro aulas sale $\tfrac5{100}=0.05$. En la de 30: $\tfrac{30}{100}\cdot\tfrac5{30}$.
:::
### 2. Esperanza de una extracción
Sea $G$ el grupo que sale. Dentro de él tienes una muestra simple, así que $E(\bar y_G\mid G=g)=\bar y_{\mathcal Ug}$. Promedia sobre los grupos con sus probabilidades:
:::anota
$$E(\bar y_G)=\sum_g\n{1}{\frac{M_g}M}\,\n{2}{\bar y_{\mathcal Ug}}=\n{3}{\bar y_{\mathcal U}}$$
1 arriba | qué tan seguido sale el aula: según sus alumnos
2 abajo | lo que esperas si sale esa
3 arriba | cada aula pesa lo que mide
:::
$\bar y$ es el promedio de $c$ extracciones con esa misma esperanza. **Queda probado (b).**
:::usa promedio-grupo a
El promedio de los promedios condicionales, con sus pesos, es el promedio total.
:::
:::cuenta Con promedios inventados
Si las aulas promedian 12, 13, 14 y 15: $0.4\cdot12+0.3\cdot13+0.2\cdot14+0.1\cdot15=13$. Es el promedio de los 100 alumnos.
:::
### 3. Separación de la varianza
La varianza de $\bar y_G$ es la de los promedios condicionales más el promedio de las varianzas condicionales:
:::anota
$$V(\bar y_G)=\n{1}{\sum_gp_g(\bar y_{\mathcal Ug}-\bar y_{\mathcal U})^2}+\n{2}{\sum_gp_g\Bigl(1-\frac b{M_g}\Bigr)\frac{S_g^2}b}$$
1 arriba | $V_1$, qué aula sale: aquí no hay ninguna $b$
2 abajo | $V_2$, qué alumnos salen: baja si encuestas a más en cada aula
:::
:::usa entre-dentro b
$V(Y)=V[E(Y\mid G)]+E[V(Y\mid G)]$.
:::
:::cuenta Con los mismos promedios
La primera parte es $0.4\cdot1+0.3\cdot0+0.2\cdot1+0.1\cdot4=1$. Si $S_g^2=10$ en todas, la segunda es $2\cdot(1-5\cdot4/100)=1.6$.
:::
### 4. Promedio de las extracciones
Las $c$ extracciones son independientes y tienen la misma varianza. La de su promedio es esa entre $c$. **Queda probado (c).**
:::cuenta De una a cuatro extracciones
Con una, la varianza es $1+1.6=2.6$. Con cuatro, $2.6/4=0.65$.
:::
:::nota Cómo reducir el error
Encuestar a más personas por grupo no toca el primer sumando. Para bajar todo hacen falta más grupos.
:::

## Un ejemplo resuelto
**Aulas completas sorteadas según tamaño.** En las aulas de 40, 30, 20 y 10 dicen que sí el 40, 50, 60 y 70 %. El valor real es 50 %.

Sorteas según tamaño y encuestas al aula completa. Al juntar a todos los alumnos de muchas repeticiones, el aula $g$ aporta en proporción a $p_gM_g$, es decir, a $M_g^2$:
:::anota
$$\frac{\n{1}{1600}\cdot\n{2}{40}+900\cdot50+400\cdot60+\n{3}{100}\cdot70}{1600+900+400+100}\approx\n{4}{46.7}\,\%$$
1 arriba | 40 por 40: sale más y trae más
2 abajo | el 40 % que dice que sí en esa aula
3 arriba | 10 por 10: casi no cuenta
4 abajo | el real es 50
:::
Las aulas grandes, que aquí dicen menos que sí, pesan de más.

**Dos correcciones.** Usa los pesos, que son proporcionales a $1/M_g$. O promedia los porcentajes de las aulas sin mirar cuántos alumnos trajeron: es lo mismo.

## Problemas
### Probabilidad con dos aulas
De esas cuatro aulas se eligen dos según tamaño, y 5 alumnos en cada una. ¿Qué probabilidad tiene un alumno del aula de 20? Responde en porcentaje.
:::respuesta 10 %
Correcto, igual que cualquier otro.
:::
:::si 5
Esa es con una sola aula.
:::
:::si 25
Esa es la de salir dentro de su aula, 5/20. Falta la probabilidad del aula.
:::
:::pista
Tienen que pasar dos cosas: que salga su aula y, dentro de ella, que salga el alumno.
:::
:::pista
$2\cdot\tfrac{20}{100}\cdot\tfrac5{20}$.
:::
:::solución
:::anota
$$\n{1}{2}\cdot\n{2}{\frac{20}{100}}\cdot\n{3}{\frac5{20}}=0.10$$
1 arriba | dos aulas
2 abajo | que salga la suya
3 arriba | que salga él adentro
:::
Su peso es 10.
:::
### Peso con un registro desactualizado
La lista decía 40 alumnos y al llegar hay 32. Sorteaste 10 aulas de una población de 2000 alumnos según la lista, y eliges 8 en esta aula. ¿Cuánto pesa cada uno?
:::respuesta 20
Correcto. Con 40 alumnos habría sido 25.
:::
:::si 25
Usaste el tamaño de la lista en las dos etapas. Dentro del aula cuentan los 32 que hay.
:::
:::pista
El aula salió con el dato viejo. Los alumnos salen con el real.
:::
:::solución
:::anota
$$\pi=\frac{10\cdot\n{1}{40}}{2000}\cdot\frac8{\n{2}{32}}=0.2\cdot0.25=0.05$$
1 arriba | el de la lista: con ese se sorteó
2 abajo | los que encontraste: entre esos elegiste
:::
El peso es 20.
:::
### Diseño que no necesita pesos
¿Cuál de estos diseños puede analizarse sin ponderar?
:::opciones
- Aulas según tamaño y 10 alumnos en cada una :: Correcto. El tamaño se cancela.
- Aulas al azar y 10 alumnos en cada una :: El alumno del aula chica tiene más opciones.
- Aulas según tamaño y todos sus alumnos :: El aula grande cuenta dos veces.
:::
:::pista
Multiplica las dos probabilidades y mira si queda $M_g$.
:::
:::solución
La primera. También sirve sortear aulas al azar y encuestar a todos.
:::
### Varianza con el doble de aulas
En un diseño según tamaño con 10 aulas, $V_1=40$ y $V_2=60$ con 10 alumnos por aula. ¿Cuánto vale $V(\bar y)$ si duplicas las aulas y dejas 10 alumnos en cada una?
:::respuesta 5
Correcto: la mitad de lo que tenías.
:::
:::si 7
Eso es lo que sale si duplicas los alumnos por aula, con aulas grandes: solo baja $V_2$.
:::
:::si 10
Ese es el valor con 10 aulas.
:::
:::pista
Las dos partes de la varianza se dividen entre el número de aulas.
:::
:::pista
$(40+60)/20$.
:::
:::solución
:::anota
$$\n{1}{\frac{40+60}{20}}=5\qquad\n{2}{\frac{40+60/2}{10}}=7$$
1 arriba | el doble de aulas: baja todo
2 abajo | el doble de alumnos: solo baja el 60
:::
Duplicar alumnos en vez de aulas cuesta las mismas entrevistas y deja la varianza cerca de 7.
:::
### Media ponderada y promedio de aulas
Demuestra que, con aulas sorteadas según tamaño y encuestadas completas, la media ponderada con pesos proporcionales a $1/M_g$ es el promedio simple de los promedios de aula.
:::pista
Suma dentro de cada aula primero.
:::
:::solución
$\sum_{g}\sum_{i\in g}\tfrac1{M_g}y_i=\sum_g\bar y_g$, porque la suma de los $M_g$ alumnos entre $M_g$ es su promedio. Los pesos suman $\sum_gM_g\cdot\tfrac1{M_g}=c$. El cociente es $\tfrac1c\sum_g\bar y_g$.
:::

## Cuándo no vale
- **Si un grupo es enorme,** $cM_g/M$ puede pasar de 1. Ese grupo entra seguro y se sortea entre los demás.
- **Si la medida de tamaño está desactualizada,** los pesos dejan de ser iguales y hay que calcularlos.
- **Aunque todos pesen igual, el error es el de los conglomerados.** La fórmula de la muestra simple lo subestima.
- **En el hogar suele haber una etapa más:** la [[persona-hogar|selección de una persona]].

:::anota
$$\frac{c\,M_g}M=\frac{10\cdot\n{1}{300}}{2000}=\n{2}{1.5}$$
1 arriba | un grupo enorme
2 abajo | no hay probabilidades mayores que 1: entra seguro
:::

## En R
```r
M <- c(40, 30, 20, 10); p <- c(40, 50, 60, 70)
weighted.mean(p, M)       # 50, el real
weighted.mean(p, M^2)     # 46.7, según tamaño y aula completa sin pesos

library(survey)           # peso = 1 / (prob_aula * prob_alumno)
# nest = TRUE si la numeración se repite entre estratos
d <- svydesign(ids = ~aula, strata = ~facultad, weights = ~peso,
               nest = TRUE, data = base)
```

## Para el informe
:::anota
"Muestra bietápica: aulas con {1:probabilidad proporcional al número de matriculados} y diez alumnos por aula con sorteo simple. La muestra es {2:autoponderada}."
1 arriba | el aula del doble sale el doble
2 abajo | todos pesan igual: no hace falta ponderar
:::

## Dónde leerlo
@lohr(5.3) trata las dos etapas con grupos sorteados por igual. @lohr(6.2) y @lohr(6.3), las probabilidades proporcionales al tamaño.

## Explícalo sin mirar
1. Por qué el tamaño del aula se cancela.
1. Qué pasa si sorteas según tamaño y encuestas a todos.
1. Las dos fuentes de error, y cuál no baja con más alumnos por aula.
1. Qué haces si el registro de matrícula estaba desactualizado.
:::modelo Por qué el tamaño del aula se cancela.
Un aula grande tiene más probabilidad de salir, en proporción a su tamaño. Pero dentro de ella cada alumno tiene menos probabilidad, porque se elige el mismo número entre más alumnos. Lo que gana en la primera etapa lo pierde en la segunda. En una escuela de 100, con dos aulas y 5 alumnos en cada una: $2 \times \frac{40}{100} \times \frac{5}{40} = 0.10$, y $2 \times \frac{20}{100} \times \frac{5}{20} = 0.10$.
- La primera etapa favorece al aula grande.
- La segunda favorece al alumno del aula chica.
- Se cancela solo si se elige el mismo número en cada aula.
falta | Creer que también se cancela al encuestar a toda el aula. Ahí el aula grande cuenta dos veces.
:::
