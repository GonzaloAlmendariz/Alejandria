---
en: bad controls, collider bias, mediator
simbolos: ["RM"]
alias: [mal control, bad control, colisionador, collider, mediador, mediator, sobrecontrol, overcontrol, sesgo de colisión, selección en la variable dependiente, paradoja de berkson, qué variables controlar]
preguntas: ["¿Mientras más controles, mejor?", "¿Qué variables no debo poner en una regresión?"]
respuesta: "No controles lo que x produce. Si está en el camino, borras parte del efecto. Si es consecuencia de x y de y, inventas una relación."
formula: |
  $$\n{1}{\text{total}}=\n{2}{\beta}+\n{3}{\gamma\,\delta}$$
  1 arriba | todo lo que $x$ hace
  2 abajo | lo que hace directo
  3 arriba | lo que hace por el camino: no lo borres
  lee | el efecto total es el directo más el que pasa por otra variable.
figura: puerta
apuesta:
  p: "En una población, el interés en la política y la confianza no tienen ninguna relación. Contestan más quienes tienen interés y quienes confían. Entre los que contestaron, ¿qué se ve?"
  o: ["Una relación negativa, que en la población no existe", "Ninguna relación", "Una relación positiva"]
  x: "Quien contestó sin tener interés, casi seguro confiaba. Al mirar solo a quienes contestaron, tener una cosa hace menos probable la otra."
confunde:
  - [omitida, "**\"Mientras más controles, mejor.\"** Es falso. Si la variable es consecuencia de x, agregarla quita una parte del efecto o inventa una relación. Una variable omitida es causa de las dos, y esa sí se agrega."]
  - [no-responde, "Es la misma falta de respuesta. Allá mueve un promedio, y aquí, una relación."]
---
## Notación
:::anota
$$p_{\n{1}{1}\;\n{2}{0}}$$
1 arriba | primero $x$: vale 1
2 abajo | después $y$: vale 0
:::

- $x\to y$ | **$x$ influye en $y$.** |
- **Causa común** | Mueve a $x$ y a $y$. **Se controla.** | distrito, para estudios y gasto
- **En el camino** | $x$ la mueve, y ella mueve a $y$. También **mediadora**. | ocupación, para estudios y salario
- **Consecuencia común** | $x$ y $y$ la mueven a ella. También **colisionador**. | contestar la encuesta
- $p_{jk}$ | **Probabilidad de quedar en la muestra** con $x=j$, $y=k$. | $p_{11}=0.8$
- $\text{RM}$ | **Razón de momios** entre $x$ e $y$. Vale 1 si no hay relación. $$\frac{N_{11}\,N_{00}}{N_{10}\,N_{01}}$$ | $1$
- $m$ | **Una variable en el camino.** | ocupación
- $w$ | **Una variable que mueve a $y$** y no guarda relación con $x$. |
- $b_{\text{total}}$ | **Lo que cambia $y$ cuando $x$ sube en 1,** sin controlar $m$. |
- $\hat\delta$ | **Lo que cambia $m$ cuando $x$ sube en 1.** |
- $N_{jk}$ | **Cuántas personas hay** con $x=j$, $y=k$. |

### Símbolos de fichas anteriores
- $x,\;y$ | **La causa que estudias y el resultado.** | estudios y salario
- $\hat\beta,\;\hat\gamma$ | **Lo que cambia $y$** cuando sube en 1 $x$, y cuando sube en 1 $m$, con la otra igual. |

## Definición y supuestos
:::boceto caminos 1 2 3

Un **mal control** es una variable que, al agregarla, aleja al coeficiente de lo que quieres saber. Para decidirlo no bastan los datos. Hace falta decir qué viene primero y qué mueve a qué.

En (a) se supone que las dos relaciones son rectas, con mínimos cuadrados. En (b), que $x$ e $y$ son de sí o no, y que ningún $p_{jk}$ es cero.

## Teorema
### a. Control de una variable en el camino
Si $y=\hat\alpha+\hat\beta x+\hat\gamma m+e$, y $\hat\delta$ es la pendiente de $m$ sobre $x$, entonces

:::anota
$$b_{\text{total}}=\n{1}{\hat\beta}+\n{2}{\hat\gamma\hat\delta}$$
1 arriba | lo que queda si controlas $m$
2 abajo | lo que borras, y era parte del efecto
:::

### b. Selección por una consecuencia común
Entre los seleccionados,

:::anota
$$\text{RM}_{\text{sel}}=\text{RM}\cdot\frac{\n{1}{p_{11}\,p_{00}}}{\n{2}{p_{10}\,p_{01}}}$$
1 arriba | entran los que tienen las dos cosas o ninguna
2 abajo | entran los que tienen solo una
:::

### c. Control de una variable que solo mueve $y$
Si $w$ no guarda relación con $x$, controlarla no cambia el coeficiente de $x$.

## Demostración
**El plan.** Son tres casos: una variable en el camino, una consecuencia común y una variable que solo mueve $y$. El primero y el último usan la cuenta de la [[omitida|variable omitida]], con otro significado. El del medio se prueba contando cuántas personas quedan en cada casilla de una tabla.

### 1. Variable en el camino
La igualdad es la misma de la variable omitida, con $m$ en lugar de $z$. **Queda probado (a).** Cambia el sentido. Cuando $z$ era causa de $x$, $\hat\gamma\hat\delta$ sobraba. Ahora $m$ es consecuencia de $x$, y $\hat\gamma\hat\delta$ es una parte legítima de lo que $x$ hace.
:::usa omitida a
Corta es larga más $\hat\gamma\hat\delta$.
:::
:::cuenta Con los números de la ficha anterior
Si $\hat\beta=1$, $\hat\gamma=8$ y $\hat\delta=0.125$, el efecto total es $1+8\cdot0.125=2$. Al controlar $m$ solo se ve el 1.
:::
:::nota Mismo cálculo, distinto sentido
Los mismos números sirven para las dos historias. Lo que decide es el orden en que ocurren las cosas.
:::
### 2. Conteo de los seleccionados
De los $N_{jk}$ de cada casilla quedan, en promedio, $N_{jk}p_{jk}$. La razón de momios con esas cantidades es

:::anota
$$\frac{\n{1}{N_{11}p_{11}}\cdot N_{00}p_{00}}{N_{10}p_{10}\cdot N_{01}p_{01}}=\n{2}{\text{RM}}\cdot\frac{p_{11}p_{00}}{p_{10}p_{01}}$$
1 arriba | los que hay, por la parte que entra
2 abajo | las cuatro $N$ juntas
:::

**Queda probado (b).**
:::cuenta Quienes contestan
$p_{00}=0.2$, $p_{01}=p_{10}=0.6$, $p_{11}=0.8$. Factor: $\dfrac{0.16}{0.36}=0.44$. De no haber relación se pasa a una negativa.
:::
### 3. Selección sin sesgo
El factor vale 1 si $p_{11}p_{00}=p_{10}p_{01}$. Ocurre cuando $p_{jk}$ es un número que depende de $x$ por otro que depende de $y$. En particular, **si la selección depende solo de $x$, no hay sesgo en la relación**.
:::cuenta La selección depende solo de $x$
Contesta el 20 % con $x=0$ y el 60 % con $x=1$, sea cual sea $y$. El factor es $\dfrac{0.6\cdot0.2}{0.6\cdot0.2}=1$.
:::
### 4. Variable que solo mueve $y$
Si $w$ no se relaciona con $x$, su $\hat\delta$ es cero. **Queda probado (c).** Suele convenir ponerla, porque achica el residuo y el error estándar.
:::usa residuos ficha
Un control sin relación con $x$ deja $\tilde x$ igual.
:::

## Un ejemplo resuelto
En 400 personas, interés y confianza no se relacionan: hay 100 en cada combinación.

| Interés | Confía | Son | Contesta | Quedan |
|---|---|---|---|---|
| No | No | 100 | 20 % | 20 |
| No | Sí | 100 | 60 % | 60 |
| Sí | No | 100 | 60 % | 60 |
| Sí | Sí | 100 | 80 % | 80 |

Entre los que contestaron:
:::anota
$$\n{1}{\frac{60}{80}}=75\,\%\qquad\n{2}{\frac{80}{140}}=57\,\%$$
1 arriba | sin interés: quedaron 80 y confían 60
2 abajo | con interés: quedaron 140 y confían 80
:::

**La diferencia de 18 puntos no existe en la población.** Las tasas son inventadas, pero el mecanismo es real: analizar a "quienes contestaron", "quienes siguen en el programa" o "quienes tienen empleo" es un control que nadie decidió poner.

:::cuenta Con la fórmula
Momios de 3 entre los no interesados y de $80/60=1.33$ entre los interesados. $1.33/3=0.44$.
:::

## Problemas
### Educación y salario
Quieres saber cuánto sube el salario por estudiar un año más, por cualquier vía. ¿Controlas la ocupación actual?
:::opciones
- No, es una de las vías :: Correcto. Estudiar cambia el salario, entre otras cosas, porque cambia el trabajo que consigues.
- Sí, porque influye en el salario :: Que influya en $y$ no basta. También es resultado de $x$.
- Sí, siempre que mejore el $R^2$ :: El $R^2$ no dice qué viene primero.
:::
:::pista
¿La ocupación viene antes o después de estudiar?
:::
:::solución
La primera. Si la pregunta fuera "entre personas con la misma ocupación", sería otra pregunta.
:::
### Control de un mediador
Una capacitación sube la nota en 10 puntos. Lo hace sobre todo porque los docentes preparan mejor las clases: el índice de preparación sube 0.4, y cada unidad de ese índice sube la nota 20 puntos. ¿Qué coeficiente queda si controlas el índice?
:::respuesta 2
Correcto. Quedaría "la capacitación casi no sirve".
:::
:::si 8
Esa es la parte que pasa por la preparación.
:::
:::si 10
Ese es el efecto total, sin controlar.
:::
:::pista
$10=\hat\beta+20\cdot0.4$.
:::
:::solución
:::anota
$$\n{1}{10}=\n{2}{\hat\beta}+\n{3}{20\cdot0.4}$$
1 arriba | todo lo que sube la nota
2 abajo | lo que queda al controlar: 2
3 arriba | lo que pasa por preparar mejor las clases: 8
:::
:::
### Selección según el sexo
Contesta el 30 % de los hombres y el 60 % de las mujeres, sin importar lo que opinen. Comparas la opinión de hombres y mujeres. ¿Qué factor multiplica la razón de momios?
:::respuesta 1
Correcto. La comparación no tiene sesgo. El promedio general sí.
:::
:::si 2
Escribe las cuatro probabilidades: $0.6\cdot0.3$ arriba y también abajo.
:::
:::pista
$p$ depende solo del sexo.
:::
:::solución
:::anota
$$\frac{\n{1}{0.6\cdot0.3}}{\n{2}{0.6\cdot0.3}}=1$$
1 arriba | mujer que opina que sí, hombre que opina que no
2 abajo | mujer que opina que no, hombre que opina que sí
:::
:::
### Análisis de quienes terminaron
Un programa de 12 semanas se sorteó. Abandonó el 40 % del grupo tratado y el 10 % del de control. Comparas solo a quienes terminaron. ¿Qué problema hay?
:::opciones
- Terminar es consecuencia del programa :: Correcto. Y quizá del resultado. El sorteo ya no protege la comparación.
- Ninguno, porque hubo sorteo :: Lo hubo al entrar. Los que quedan ya no son una muestra sorteada.
- Solo se pierde precisión :: Se pierde también la semejanza entre los grupos.
:::
:::pista
¿Quién abandona?
:::
:::solución
La primera. Es la razón para analizar a todos los sorteados.
:::
### Variable medida antes
"Si se midió antes que $x$, controlarlo no hace daño." Busca un contraejemplo.
:::pista
Una variable previa puede ser consecuencia común de otras dos que no mediste.
:::
:::solución
Sea $z$ previa, consecuencia de $u_1$ y $u_2$. $u_1$ también mueve a $x$, y $u_2$ también mueve a $y$. Sin controlar $z$, $x$ e $y$ no tienen ninguna causa común. Al controlarla, $u_1$ y $u_2$ quedan relacionadas, y con ellas $x$ e $y$. Medir antes ayuda mucho y no es una garantía.
:::

## Cuándo no vale
- **La lista depende de la pregunta.** Un control puede ser malo para el efecto total y necesario para otra cosa.
- **Restar para "medir la vía" es frágil.** $\hat\beta$ con $m$ incluida solo es el efecto directo si nada más relaciona $m$ con $y$. Los supuestos completos están en [[mediacion|mediación]].
- **Ni el valor p ni el $R^2$ detectan un mal control.** Suele mejorar los dos.
- **Elegir entre muchas variables permitidas** se puede dejar a un algoritmo: ve [[aprendizaje-controles|controles con aprendizaje automático]].
- **También pasa sin regresión,** cuando solo se estudia a pacientes o usuarios: [[controles-hospital]].
- **La variable se midió antes de la causa.** Casi siempre se puede controlar, con dos excepciones: [[control-antes]] y [[control-instrumento]].

## En R
```r
d <- expand.grid(interes = 0:1, confia = 0:1)
d$n <- 100
d$p <- c(0.2, 0.6, 0.6, 0.8)

tapply(d$confia * d$n, d$interes, sum) / 200              # 0.50 0.50
tapply(d$confia * d$n * d$p, d$interes, sum) /
  tapply(d$n * d$p, d$interes, sum)                       # 0.75 0.57
```

## Para el informe
:::anota
"Se controló por {1:edad, sexo y distrito}, anteriores al programa. No se incluyó la ocupación actual {2:porque el programa puede haberla cambiado}."
1 arriba | vienen antes
2 abajo | está en el camino
:::

## Dónde leerlo
- Cinelli, Forney y Pearl recorren <a href="https://ftp.cs.ucla.edu/pub/stat_ser/r493-reprint.pdf" target="_blank" rel="noreferrer">18 casos de controles buenos, malos y neutros</a>, en inglés.
- @lohr(8.1) trata a quienes no contestan, desde el promedio.

## Explícalo sin mirar
1. Los tres dibujos: causa común, en el camino y consecuencia común.
1. Cómo aparece una relación donde no hay ninguna.
1. Por qué mirar a quienes terminaron rompe un sorteo.
1. Una variable que hayas controlado y que hoy dejarías fuera.
