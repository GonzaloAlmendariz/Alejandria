---
en: Cox proportional hazards model, hazard ratio
simbolos: ["h(t|x)", "HR"]
alias: [modelo de Cox, regresión de Cox, hazard ratio, razón de riesgos instantáneos, riesgos proporcionales, tasa instantánea]
preguntas: ["¿Qué quiere decir un hazard ratio de 0.7?", "¿Cómo comparo la duración de dos grupos con controles?"]
respuesta: "Compara, en cada momento, el ritmo al que ocurre un hecho entre quienes todavía no lo tuvieron. Una razón de 0.7 dice que ese ritmo es 30 % menor."
formula: |
  $$h(t\mid x)=\n{1}{h_0(t)}\cdot\n{2}{e^{\beta x}}$$
  1 arriba | el ritmo base, que puede tener cualquier forma
  2 abajo | cuánto lo multiplica $x$, igual en todo momento
  lee | el ritmo en el momento t para un x dado es el ritmo base en t, por e elevado a beta por x.
figura: cox
confunde:
  - [supervivencia, "**\"Una razón de 0.5 quiere decir que duran el doble.\"** Es falso en general. Es la mitad del ritmo en cada momento. Cuánto más duran depende de la forma de la curva."]
  - [regresion-conteos, "La regresión de Poisson supone un ritmo parejo mientras se observa. Cox deja que el ritmo suba y baje, y solo compara grupos."]
---
## La idea
El **ritmo** de un momento, en inglés *hazard*, es la parte de los que quedan a la que le ocurre el hecho enseguida. Si 50 siguen en el programa y esa semana lo dejan 2, el ritmo es 0.04 por semana.

Cox compara ese ritmo entre dos grupos. La **razón de ritmos**, HR por sus siglas en inglés, es $e^\beta$.

**Cómo se estima.** Cada vez que alguien deja el programa se mira quiénes estaban en observación y se pregunta: entre ellos, ¿qué tan probable era que fuera justo esa persona?
:::anota
$$\frac{\n{1}{e^{\beta x_i}}}{\n{2}{\sum_{\text{siguen}}e^{\beta x_j}}}$$
1 arriba | quien tuvo el hecho
2 abajo | todos los que estaban en observación
:::

El ritmo base aparece arriba y abajo y se cancela. Por eso no hace falta suponerle una forma. Solo importa el orden en que ocurren los hechos.

**De la razón a la parte que sigue.** Las dos curvas quedan unidas por una potencia:
:::anota
$$S_1(t)=\n{1}{S_0(t)}^{\,\n{2}{\text{HR}}}$$
1 abajo | la parte que sigue en el grupo de comparación
2 arriba | la razón va como exponente
:::

**El supuesto principal** es que la razón sea la misma siempre. Si un programa ayuda el primer mes y después nada, una sola razón mezcla las dos épocas.

## Un ejemplo resuelto
Se compara cuánto tardan en dejar un programa quienes tienen un tutor y quienes no. La regresión da $b=-0.36$ para "tiene tutor".

$e^{-0.36}=0.70$: entre los que siguen en el programa, el ritmo de abandono es 30 % menor con tutor.

Sin tutor, a los 12 meses sigue el 60 %. Con tutor:
:::anota
$$0.60^{\n{1}{0.70}}=\n{2}{0.70}$$
1 arriba | la razón de ritmos
2 abajo | la parte que sigue con tutor
:::

Son 10 personas más de cada 100. Ese dato se entiende mejor que la razón, y conviene informar los dos. Que aquí la razón y la parte que sigue sean 0.70 es una coincidencia.

## Problemas
### Parte que sigue con el programa
Sin programa, el 60 % sigue estudiando al año. La razón de ritmos de abandono es 0.5. ¿Qué parte sigue estudiando con el programa?
:::respuesta 0.775 0.005
Correcto.
:::
:::si 0.3
Multiplicaste. La razón va como exponente, y con menos abandono deben seguir más.
:::
:::si 0.8
Redujiste a la mitad los que abandonan. Es una buena aproximación, que falla cuando abandonan muchos.
:::
:::pista
$0.60^{0.5}$.
:::
:::solución
$\sqrt{0.60}=0.775$: 77 de cada 100, contra 60.
:::
### Riesgo doble
En un grupo, la mitad sigue sin recaer a los 6 meses. En el otro, la razón de ritmos de recaída es 2. ¿Qué parte sigue sin recaer?
:::respuesta 0.25
Correcto.
:::
:::si 1
Multiplicaste por 2. La razón va como exponente.
:::
:::pista
$0.5^2$.
:::
:::solución
$0.5^2=0.25$. Recae el 75 % contra el 50 %. El ritmo es el doble, y la parte que recae no lo es.
:::
### Curvas que se cruzan
Las curvas de Kaplan-Meier de dos grupos se cruzan al mes 5. El modelo de Cox da una razón de 1.02, sin diferencia significativa. ¿Qué se informa?
:::opciones
- Que la diferencia cambia con el tiempo, y se muestran las dos curvas :: Correcto. Un grupo va mejor al comienzo y el otro después. La razón única los promedia.
- Que los grupos son iguales :: Son distintos en los dos tramos, en direcciones contrarias.
- Que faltan casos :: Con más casos, la razón única seguiría sin describir lo que pasa.
:::
:::pista
¿La razón es la misma antes y después del mes 5?
:::
:::solución
El supuesto de razón constante no se cumple. Se informa la parte que sigue en meses elegidos de antemano, o una razón para cada tramo.
:::

## Cuándo no vale
- **Si la razón cambia con el tiempo.** Se revisa con las curvas y con `cox.zph`.
- **Con una variable medida después de empezar,** como "asistió a 10 sesiones": para asistir a 10 hay que haber seguido hasta ahí. Eso fabrica un efecto.
- **Con censura que da información,** falla igual que la [[supervivencia|curva de Kaplan-Meier]].
- **Con pocos hechos.** Cuentan los hechos, no las personas. Una guía es tener al menos 10 o 15 por variable.
- **Si la razón cambia con el tiempo** se puede informar la diferencia en meses: [[tiempo-restringido]].

## En R
```r
library(survival)
m <- coxph(Surv(time, status) ~ x, data = aml)   # base incluida en survival
round(exp(coef(m)), 2)                           # 2.50
round(cox.zph(m)$table["GLOBAL", "p"], 2)        # valor p alto: no se ve que la razon cambie
0.60^0.5                                         # 0.775
# con el diseno de una encuesta: survey::svycoxph(Surv(meses, dejo) ~ x, diseno)
```

## Para el informe
"Con tutor, el ritmo de abandono fue 30 % menor. A los 12 meses seguían en el programa 70 de cada 100, contra 60 de cada 100 sin tutor."

## Dónde leerlo
<a href="https://arxiv.org/abs/2601.09571" target="_blank" rel="noreferrer">Un artículo sobre cómo leer las razones de ritmos</a>, en inglés, con la relación entre la razón y las curvas y los errores de lectura más comunes.
