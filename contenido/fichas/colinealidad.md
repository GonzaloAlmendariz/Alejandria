---
en: multicollinearity, variance inflation factor (VIF)
simbolos: ["VIF", "R²ⱼ"]
alias: [multicolinealidad, colinealidad, factor de inflación de la varianza, VIF, variables muy correlacionadas]
preguntas: ["¿Es un problema que dos variables estén muy correlacionadas?", "¿Quito una variable si el VIF es mayor que 10?"]
respuesta: "Si dos variables se mueven juntas, los datos casi no muestran a una cambiar sin la otra. Cada coeficiente queda impreciso, aunque no equivocado."
formula: |
  $$V(b_j)=\n{1}{\frac{\sigma^2}{(n-1)s_j^2}}\cdot\n{2}{\frac1{1-R_j^2}}$$
  1 abajo | la varianza si $x_j$ no se pareciera a ninguna otra
  2 arriba | el VIF: cuánto se agranda por parecerse
  lee | la varianza del coeficiente j es la que tendría solo, por el factor de inflación de la varianza.
figura: colinealidad
calculadora: colinealidad
apuesta:
  p: "Dos variables tienen correlación 0.9. ¿Cuántas veces mayor es el error estándar de cada coeficiente, frente a no tener correlación?"
  o: ["2.3 veces", "9 veces", "1.1 veces"]
  x: "El VIF es 1/(1 − 0.81) = 5.3, y el error crece con su raíz: 2.3."
confunde:
  - [omitida, "**\"El VIF es alto, así que quito una de las dos.\"** Suele ser un error. Si la que quitas influye en el resultado, su efecto pasa a la otra. Cambias un coeficiente impreciso por uno equivocado."]
  - [malos, "Una variable que es consecuencia de la otra también va correlacionada con ella. Ahí el problema no es el VIF: no debía estar en el modelo."]
---
## Notación
En las cuatro casas viven 1, 3, 2 y 6 personas. Sus casas tienen 1, 2, 2 y 5 cuartos. Las dos variables dicen casi lo mismo.
- $x_j$ | **La variable** cuyo coeficiente interesa. | personas
- $b_j$ | **Su coeficiente estimado,** con las otras en el modelo. |
- $R_j^2$ | **Qué parte de $x_j$ se predice con las otras.** No usa el resultado. | $0.96$
- $\text{VIF}$ | **El factor de inflación de la varianza.** | $25.2$
- $r$ | **La correlación** entre las dos variables. | $0.98$

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de los errores** de la regresión. |
- $s_j^2$ | **La varianza de $x_j$** en la muestra. | $\tfrac{14}3$
- $\tilde x$ | **Lo que queda de $x_j$** al quitarle lo que predicen las otras. |
- $n$ | **El número de casos.** | $4$
- $\operatorname{Cov}$ | **La covarianza** entre dos coeficientes, de una muestra a otra. |

## Definición y supuestos
El VIF sale de una regresión auxiliar: $x_j$ contra las demás variables del modelo.
:::anota
$$\text{VIF}_j=\frac1{1-\n{1}{R_j^2}}$$
1 abajo | si las otras la predicen bien, queda poco para comparar
:::

Vale 1 si no hay relación y no tiene límite. Con $R_j^2=1$ una variable es copia exacta de las otras y el coeficiente no existe.

Se supone que la forma del modelo es correcta y que la variación es pareja. La colinealidad **no rompe ningún supuesto**: los coeficientes siguen sin sesgo y el error estándar es el correcto. Es grande porque hay poca información.

## Teorema
### a. Inflación de la varianza
:::anota
$$V(b_j)=\frac{\sigma^2}{(n-1)s_j^2}\cdot\n{1}{\text{VIF}_j}$$
1 abajo | el precio de compartir información
:::
### b. Con dos variables
:::anota
$$\text{VIF}=\frac1{1-\n{1}{r^2}}$$
1 abajo | la correlación entre las dos, al cuadrado
:::
### c. La suma se estima bien
Con las dos en desviaciones estándar:
:::anota
$$V(b_1+b_2)=\frac{\sigma^2}{n-1}\cdot\n{1}{\frac2{1+r}}$$
1 arriba | baja cuando $r$ sube
:::

## Demostración
**El plan.** Un coeficiente se calcula con lo que queda de su variable al quitarle las otras. Se escribe su varianza con ese resto y se cuenta cuánto resto hay. Para la suma hace falta también la covarianza de los dos coeficientes, que es negativa y compensa.

### 1. La varianza depende del resto
El coeficiente se puede calcular solo con $\tilde x$. Es una suma de resultados con pesos fijos, y su varianza es:
:::anota
$$b_j=\frac{\sum\tilde x_iy_i}{\sum\tilde x_i^2}\quad\Rightarrow\quad V(b_j)=\frac{\sigma^2}{\n{1}{\sum\tilde x_i^2}}$$
1 abajo | cuanto menos resto, más varianza
:::

El resto es la parte no predicha: $\sum\tilde x_i^2=(1-R_j^2)(n-1)s_j^2$. Al ponerlo abajo sale (a). **Queda probado (a).**
:::usa residuos c
Lo que queda de $x$ al quitarle las otras es $1-R^2$ de su variación.
:::
:::casas
De 14 de variación en personas queda $14\cdot(1-0.96)=0.56$ al quitar lo que dicen los cuartos.
:::
### 2. Dos variables
Con una sola variable en la regresión auxiliar, su $R^2$ es la correlación al cuadrado. **Queda probado (b).**
:::usa correlacion c
Con una variable, la parte predicha es $r^2$.
:::
:::casas
$r^2=\dfrac{11^2}{14\cdot9}=0.96$ y el VIF es $1/(1-0.9603)=25.2$. El error estándar se multiplica por 5.
:::
### 3. La suma de los dos
Los dos coeficientes compiten por lo mismo: si uno sale alto, el otro sale bajo. Su covarianza es $-r$ veces la varianza de cada uno. Con las dos variables en desviaciones estándar:
:::anota
$$V(b_1+b_2)=\frac{\sigma^2}{n-1}\cdot\frac{\n{1}{1+1}-\n{2}{2r}}{1-r^2}$$
1 arriba | las dos varianzas
2 abajo | la covarianza, dos veces y negativa
:::

Como $1-r^2=(1-r)(1+r)$, se cancela $1-r$ y queda $2/(1+r)$. **Queda probado (c).**
:::cuenta Con correlación 0.9
Cada coeficiente tiene varianza 5.26 veces mayor que sin correlación. La suma tiene $2/1.9=1.05$, menos que el 2 que tendría sin correlación.
:::

## Un ejemplo resuelto
En 500 hogares se predice la asistencia escolar con el ingreso y la educación de los padres, que tienen correlación 0.9:

| | Error si $r=0$ | Error real |
|:--|--:|--:|
| Ingreso | 0.045 | 0.103 |
| Educación | 0.045 | 0.103 |

:::anota
$$0.045\cdot\sqrt{\n{1}{5.26}}=0.103$$
1 abajo | el VIF con $r=0.9$
:::

Para tener el mismo error que sin correlación harían falta 5.26 veces más hogares: unos 2630.

**Qué hacer depende de la pregunta.**

- **Interesa el efecto de un programa** y las dos son controles: no hay nada que resolver. El error del programa no depende de cuánto se parecen los controles entre sí.
- **Interesa el nivel socioeconómico:** se junta a las dos en un [[componentes|índice]] o se informa su efecto conjunto, que está bien estimado.
- **Interesa separarlas:** hacen falta más casos, o personas con mucho ingreso y poca educación y al revés.

## Problemas
### Factor de inflación
Las otras variables predicen el 75 % de la variación de la edad. ¿Cuánto vale su VIF?
:::respuesta 4
Correcto.
:::
:::si 1.33
Dividiste entre 0.75. Va lo que no se predice, 0.25.
:::
:::si 0.25
Ese es el resto. El VIF es uno entre ese número.
:::
:::pista
$1/(1-0.75)$.
:::
:::solución
$1/0.25=4$. El error estándar se duplica, porque crece con la raíz.
:::
### Error estándar con dos variables
Dos variables tienen correlación 0.8. ¿Por cuánto se multiplica el error estándar de cada coeficiente?
:::respuesta 1.67
Correcto.
:::
:::si 2.78
Ese es el VIF, que multiplica a la varianza. Falta la raíz.
:::
:::si 5
Usaste $1-0.8$. La correlación va al cuadrado.
:::
:::pista
$\sqrt{1/(1-0.64)}$.
:::
:::solución
$1/0.36=2.78$ y $\sqrt{2.78}=1.67$. Una correlación de 0.8 parece altísima y ni siquiera duplica el error.
:::
### Controles parecidos entre sí
En una evaluación con sorteo, los controles son ingreso, gasto y valor de la vivienda, con VIF de 12, 14 y 9. El VIF del programa es 1.02. ¿Qué se hace?
:::opciones
- Nada: el efecto del programa se estima igual de bien :: Correcto. Los controles compiten entre sí, no con el programa.
- Quitar dos de los tres controles :: No mejora el error del programa y puede empeorarlo.
- No publicar, porque el modelo tiene multicolinealidad :: El coeficiente que interesa no está afectado.
:::
:::pista
¿Qué VIF corresponde al coeficiente que se va a informar?
:::
:::solución
El sorteo hace que el programa no se parezca a ningún control. No se interpreta el coeficiente de cada control por separado, y no hacía falta.
:::
### Variable quitada por el VIF
Un modelo mide el efecto de los años de estudio en el salario. La habilidad tiene correlación 0.85 con los años de estudio, y también influye en el salario. Un analista la quita por su VIF. ¿Qué pasa con el coeficiente de los años de estudio?
:::opciones
- Queda más preciso y con sesgo: recoge también el efecto de la habilidad :: Correcto. Un intervalo angosto alrededor de un número equivocado es peor que uno ancho.
- Queda más preciso y correcto :: La precisión viene de atribuirle a los años de estudio lo que hace la habilidad.
- No cambia :: Cambia justamente porque las dos se parecen.
:::
:::pista
Es una variable omitida.
:::
:::solución
El VIF describe la precisión. La decisión de qué controlar sale de la pregunta y de las causas, no de un corte.
:::
### La resta de dos coeficientes
Demuestra que, con las dos variables en desviaciones estándar, $V(b_1-b_2)=\dfrac{\sigma^2}{n-1}\cdot\dfrac2{1-r}$. ¿Qué dice cuando $r$ se acerca a 1?
:::pista
En la resta, la covarianza se resta dos veces.
:::
:::solución
$V(b_1-b_2)=\dfrac{\sigma^2}{n-1}\cdot\dfrac{1+1+2r}{1-r^2}$. El numerador es $2(1+r)$ y se cancela con uno de los factores de abajo.

Con $r$ cerca de 1 crece sin límite. Los datos dicen bien cuánto suman los dos efectos y casi nada sobre cómo se reparten.
:::

## Cuándo no vale
- **Los cortes de 5 o 10** son costumbres. Con 20 000 casos, un VIF de 10 puede dejar un error chico. Con 60, uno de 3 ya molesta.
- **La edad y su cuadrado** siempre tienen un VIF alto. No importa: se leen juntas.
- **Una categórica** da un VIF por columna, que cambia con la referencia. Hay una versión para la variable entera.
- **Para predecir** en datos parecidos no estorba. Falla si en los datos nuevos las variables dejan de moverse juntas.
- **Al planear un estudio** el mismo número dice cuánta muestra agrega un control parecido: [[muestra-regresion]].
- **Las variables suman siempre lo mismo.** No es parecido, es una cuenta exacta: [[partes-explican]].

## En R
```r
personas <- c(1, 3, 2, 6); cuartos <- c(1, 2, 2, 5)
1 / (1 - summary(lm(personas ~ cuartos))$r.squared)     # 25.2
c(1 / (1 - 0.9^2), sqrt(1 / (1 - 0.8^2)))               # 5.26 1.67
m <- lm(mpg ~ wt + hp, data = mtcars)
r2 <- summary(lm(wt ~ hp, data = mtcars))$r.squared; 1 / (1 - r2)   # 1.77
# con el paquete car: car::vif(m)
```

## Para el informe
"El ingreso y la educación de los padres se mueven juntos (correlación 0.9). Su asociación conjunta con la asistencia es clara. Los datos no permiten decir cuál de los dos pesa más."

## Dónde leerlo
<a href="https://openintro-ims.netlify.app/inf-model-mlr" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 25, en inglés. Qué afecta y qué no: <a href="https://biostat.app.vumc.org/wiki/pub/Main/BioMod/notes.pdf" target="_blank" rel="noreferrer">notas de Frank Harrell</a>, sección 4.6.

## Explícalo sin mirar
1. Por qué el error crece cuando dos variables se parecen.
1. Por qué quitar una de las dos puede ser peor.
1. Por qué la suma de los dos efectos se estima bien.
1. Por qué no importa el VIF de los controles.
:::modelo Por qué quitar una de las dos puede ser peor.
Con las dos variables en el modelo, cada coeficiente es impreciso y está bien centrado. Si quito una que también influye en el resultado, la que queda carga con el efecto de ambas. El error estándar baja, así que el resultado parece mejor, y el número ya no es el efecto que quería medir. Solo conviene quitarla si no influye en el resultado o si no correspondía controlarla.
- Imprecisión y sesgo son problemas distintos.
- La que queda recoge el efecto de la otra.
- El intervalo sale angosto y mal ubicado.
falta | Decir que hay que quitarla siempre que el VIF pase de 10.
:::
