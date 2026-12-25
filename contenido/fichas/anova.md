---
en: analysis of variance
simbolos: ["SCE", "SCD", "F", "η²"]
alias: [análisis de varianza, ANOVA, ANOVA de un factor, comparación de varias medias, prueba F, eta cuadrado, Tukey, comparaciones a posteriori]
preguntas: ["¿Cómo comparo tres o más promedios?", "La F salió significativa. ¿Qué grupo es distinto?"]
respuesta: "El análisis de varianza compara varios promedios de una sola vez. Mira si se separan entre sí más de lo que se explica por la variación dentro de los grupos."
formula: |
  $$F=\frac{\n{1}{\text{SCE}/(k-1)}}{\n{2}{\text{SCD}/(n-k)}}$$
  1 arriba | lo que se separan los promedios de los grupos
  2 abajo | lo que varían las personas dentro de su grupo
  lee | F es la variación entre los grupos, entre la variación dentro de ellos, cada una con sus grados de libertad.
figura: anova
apuesta:
  p: "Cuatro regiones tienen exactamente el mismo promedio real. Se comparan de a dos, con seis pruebas al 5 %. ¿Qué tan probable es ver al menos una diferencia falsa?"
  o: ["Cerca de 20 %", "5 %", "30 %"]
  x: "Las seis pruebas comparten grupos y por eso no llega a 30 %. El análisis de varianza lo mantiene en 5 %."
confunde:
  - [entre-dentro, "**\"Si la F es significativa, todos los grupos son distintos.\"** Es falso. Dice que no todos son iguales: puede haber uno solo aparte. La separación entre y dentro es la de esa ficha; aquí se usa para probar una hipótesis."]
  - [dos-medias, "Con dos grupos y varianzas iguales, la F es la t al cuadrado."]
  - [muchas, "Después de la F, las comparaciones de a dos se corrigen por ser varias."]
---
## Notación
En las cuatro casas: A y B, sin programa, gastan 2 y 4; C y D, con programa, 6 y 8. Son dos grupos de dos.
- $k$ | **El número de grupos.** | $2$
- $m$ | **Los casos de cada grupo,** si todos tienen los mismos. | $2$
- $\bar y_g$ | **El promedio del grupo** $g$. | $3$ y $7$
- $\text{SCE}$ | **La suma de cuadrados entre grupos.** | $16$
- $\text{SCD}$ | **La suma de cuadrados dentro de los grupos.** | $4$
- $F$ | **El cociente** de las dos, cada una entre sus grados de libertad. | $8$
- $\eta^2$ | **Eta cuadrado:** la parte de la variación que está entre los grupos. | $0.80$

### Símbolos de fichas anteriores
- $n$ | **El total de casos.** | $4$
- $\bar y$ | **El promedio general.** | $5$
- $y_{gi}$ | **El valor de la persona** $i$ del grupo $g$. |
- $\mu_g,\;\mu$ | **Los promedios reales** de cada grupo y del conjunto. |
- $\sigma^2$ | **La varianza real** dentro de los grupos. |
- $t$ | **La prueba para dos grupos.** | $2.83$

## Definición y supuestos
La pregunta es si todos los grupos podrían tener el mismo promedio real: $\mu_1=\mu_2=\cdots=\mu_k$. Las dos variaciones son:
:::anota
$$\text{SCE}=\sum_g n_g(\n{1}{\bar y_g-\bar y})^2\qquad\text{SCD}=\sum_g\sum_i(\n{2}{y_{gi}-\bar y_g})^2$$
1 abajo | cada grupo, contra el promedio general
2 abajo | cada persona, contra su grupo
:::

Se supone que:
1. Las personas son independientes.
1. Dentro de cada grupo la variación es parecida. Con tamaños iguales, este supuesto importa poco.
1. Los promedios se acercan a una normal.

## Teorema
### a. La variación se reparte sin sobras
:::anota
$$\n{1}{\text{total}}=\text{SCE}+\text{SCD}$$
1 abajo | cada persona contra el promedio general
:::
### b. Lo que mide cada parte
:::anota
$$E\Bigl(\tfrac{\text{SCE}}{k-1}\Bigr)=\sigma^2+\n{1}{\frac{m\sum(\mu_g-\mu)^2}{k-1}}$$
1 abajo | cero si todos los promedios son iguales
:::
### c. Con dos grupos
:::anota
$$F=\n{1}{t^2}$$
1 abajo | la t clásica, con varianza conjunta
:::

## Demostración
**El plan.** El reparto (a) sale de abrir un cuadrado y ver que el término cruzado suma cero. Para (b) se mira a los promedios de los grupos como si fueran $k$ datos: su varianza junta el azar y las diferencias reales. Con dos grupos, la suma entre grupos se reduce a una sola resta, y aparece la t.

### 1. Reparto de la variación
La distancia de una persona al promedio general se parte en dos: hasta su grupo y del grupo al general. Al elevar al cuadrado aparece un término cruzado. Dentro de cada grupo:
:::anota
$$2(\bar y_g-\bar y)\n{1}{\sum_i(y_{gi}-\bar y_g)}=0$$
1 abajo | las distancias al promedio propio suman cero
:::

Quedan solo los dos cuadrados. **Queda probado (a).**
:::usa entre-dentro
Es la misma separación de la varianza total, con sumas en lugar de promedios.
:::
:::casas
El total es $9+1+1+9=20$. Entre grupos, $2\cdot4+2\cdot4=16$. Dentro, $1+1+1+1=4$.
:::
### 2. La variación entre promedios
Supón $m$ casos por grupo. El promedio de un grupo se aparta del suyo real con varianza $\sigma^2/m$. La varianza de los $k$ promedios observados junta ese azar y las diferencias reales:
:::anota
$$E\Bigl(\frac{\sum(\bar y_g-\bar y)^2}{k-1}\Bigr)=\n{1}{\frac{\sigma^2}m}+\n{2}{\frac{\sum(\mu_g-\mu)^2}{k-1}}$$
1 abajo | el azar de cada promedio
2 arriba | lo que de verdad se diferencian
:::

Al multiplicar por $m$ sale (b). Abajo, la varianza dentro de los grupos estima $\sigma^2$ siempre, sean iguales los promedios o no. Si son iguales, arriba y abajo estiman lo mismo y $F$ queda cerca de 1. **Queda probado (b).**
:::usa n-1
La varianza con $k-1$ no se inclina hacia ningún lado.
:::
:::cuenta En las cuatro casas
Los promedios 3 y 7 tienen varianza 8. Por $m=2$ da 16.
:::
### 3. Dos grupos
Con dos grupos de $m$, los dos promedios quedan a la misma distancia del general: la mitad de su diferencia. Entonces:
:::anota
$$F=\frac{\n{1}{m(\bar y_1-\bar y_2)^2/2}}{s_p^2}=\Bigl[\frac{\bar y_1-\bar y_2}{\n{2}{s_p\sqrt{2/m}}}\Bigr]^2=t^2$$
1 arriba | es $2m$ por la mitad de la diferencia, al cuadrado
2 abajo | el error estándar clásico
:::

**Queda probado (c).** Con tamaños distintos sale igual, con más álgebra.
:::usa ji-t-f ficha
Una $t$ al cuadrado es una $F$ con 1 grado de libertad arriba.
:::
:::casas
$t=4/1.41=2.83$ y $t^2=8$. La $F$ es $16/(4/2)=8$.
:::

## Un ejemplo resuelto
Tres métodos de capacitación, con tres personas cada uno:

| Método | Puntajes | Promedio |
|:--|:--|--:|
| A | 4, 6, 8 | 6 |
| B | 8, 10, 12 | 10 |
| C | 3, 5, 7 | 5 |

El promedio general es 7. **Entre métodos:** $3\,(1+9+4)=42$. **Dentro:** $8+8+8=24$.
:::anota
$$F=\frac{\n{1}{42/2}}{\n{2}{24/6}}=\frac{21}4=5.25$$
1 arriba | tres grupos, menos uno
2 abajo | nueve personas, menos tres grupos
:::

Con 2 y 6 grados de libertad, lo que pasa de 5.14 aparece por azar menos del 5 % de las veces. Los métodos no parecen iguales.

**¿Cuál se diferencia?** Con la corrección de Tukey, B menos C son 5 puntos, con intervalo de 0.0 a 10.0, y las otras dos comparaciones incluyen el cero. Nueve personas alcanzan para sospechar, no para elegir un método.

## Problemas
### F desde los promedios
Tres grupos de 20 personas tienen promedios 10, 12 y 14. Dentro de cada grupo la desviación es 5. ¿Cuánto vale $F$?
:::respuesta 3.2
Correcto.
:::
:::si 0.16
Falta multiplicar por los 20 casos de cada grupo.
:::
:::si 16
Dividiste entre la desviación. Abajo va la varianza, 25.
:::
:::pista
La varianza de 10, 12 y 14 es 4.
:::
:::solución
Arriba, $20\cdot4=80$. Abajo, $5^2=25$. $F=80/25=3.2$. Con 2 y 57 grados de libertad, el corte es 3.16.
:::
### Grados de libertad de abajo
Se compara a 100 personas repartidas en 5 regiones. ¿Cuántos grados de libertad tiene la variación dentro de las regiones?
:::respuesta 95
Correcto.
:::
:::si 99
Esos son los del total. Cada región estimó su propio promedio.
:::
:::si 4
Esos son los de arriba, entre regiones.
:::
:::pista
Un promedio estimado por región.
:::
:::solución
$100-5=95$. Los de arriba son $5-1=4$, y juntos suman los 99 del total.
:::
### Después de una F significativa
Se comparan los puntajes de 6 regiones y $F$ da $p=0.01$. ¿Qué se puede escribir en el informe?
:::opciones
- Que no todas las regiones tienen el mismo promedio, y luego las comparaciones corregidas :: Correcto. La $F$ no dice cuáles son distintas.
- Que las seis regiones son distintas entre sí :: Puede haber cinco iguales y una aparte.
- Que la región con el promedio más alto es mejor que las demás :: La más alta de seis siempre existe, también cuando todas son iguales.
:::
:::pista
¿Qué hipótesis pone a prueba la $F$?
:::
:::solución
Se informa la $F$ y después qué pares se diferencian, con una corrección como la de Tukey. Si solo interesaba comparar cada región con la capital, conviene decirlo antes y probar solo esas cinco.
:::
### Variaciones muy distintas
Un grupo de 12 personas tiene desviación 30 y otros tres, de 80 personas, tienen desviación 10. ¿Qué se hace para comparar los promedios?
:::opciones
- Un análisis de varianza que no junta las varianzas, como el de Welch :: Correcto. El grupo chico y muy variable haría que la $F$ clásica rechace demasiado.
- La $F$ clásica, porque hay muchos casos :: El total no arregla la mezcla de varianzas cuando los tamaños son tan distintos.
- Quitar el grupo de 12 :: Es parte de la pregunta. Hay un método que lo admite.
:::
:::pista
Es el mismo problema que con dos grupos.
:::
:::solución
En R, `oneway.test` hace la versión de Welch si no se le pide otra cosa. Otra opción es una regresión con errores robustos.
:::

## Cuándo no vale
- **Con datos de encuesta,** los grados de libertad y los errores salen del diseño: `svyglm` y después `regTermTest`.
- **Si los grupos tienen un orden** (edad, nivel educativo), la $F$ no lo aprovecha. Una tendencia se detecta mejor con una regresión.
- **Un $\eta^2$ chico no quita importancia,** y uno grande con pocos casos suele estar inflado.
- **No responde cuánto se diferencian.** Eso lo dicen los promedios con su intervalo, que van siempre.
- **Si los grupos varían distinto,** conviene la versión de Welch: [[varianzas-distintas]]. Para saber cuáles difieren, [[comparar-grupos]].
- **Si la pregunta es una sola comparación,** como un grupo contra los demás, un contraste la detecta mejor: [[contrastes]].

## En R
```r
y <- c(4, 6, 8, 8, 10, 12, 3, 5, 7); g <- factor(rep(c("A", "B", "C"), each = 3))
summary(aov(y ~ g))              # F = 5.25, p = 0.048
TukeyHSD(aov(y ~ g))             # C-B: -5 (-10.01 a 0.01)
oneway.test(y ~ g)               # la version de Welch
qf(0.95, 2, 6)                   # 5.14
```

## Para el informe
"Los tres métodos no tienen el mismo puntaje promedio, $F(2, 6)=5.25$, $p=0.048$. La mayor diferencia es entre B y C, 5 puntos. Con nueve personas, el intervalo corregido de cada par incluye el cero."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inference-many-means" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 22, en inglés: la $F$ por simulación y con la fórmula.

## Explícalo sin mirar
1. Qué compara la $F$, arriba y abajo.
1. Por qué queda cerca de 1 si los promedios son iguales.
1. Por qué no se hacen directamente todas las comparaciones de a dos.
1. Qué falta después de una $F$ significativa.
:::modelo Por qué queda cerca de 1 si los promedios son iguales.
Aunque los promedios reales sean iguales, los observados se separan un poco por azar. Cuánto se separan depende de la variación de las personas. Arriba se mide esa separación y se multiplica por el número de casos, para llevarla a la escala de una persona. Abajo se mide la variación entre personas directamente. Si solo hay azar, los dos números estiman lo mismo y su cociente ronda el 1.
- Los promedios observados varían aunque los reales sean iguales.
- Arriba y abajo estiman la misma varianza.
- Una diferencia real agranda solo lo de arriba.
falta | Decir que $F$ vale cero cuando no hay diferencia.
:::
