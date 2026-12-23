---
en: causal diagrams
simbolos: [DAG]
alias: [diagrama causal, grafo causal, confusor, variable de confusión, mediador, colisionador, efecto común, causa común, confounder, mediator, collider]
preguntas: ["¿Por qué variables tengo que controlar?", "¿Controlar más es siempre mejor?"]
respuesta: "Dibuja qué causa qué. Controla las causas comunes. No controles los pasos intermedios ni los efectos comunes."
figura: causas
apuesta:
  p: "Un colegio admite a quien destaca en notas o en deporte. En la población, las dos cosas no tienen relación. ¿Qué ves entre los admitidos?"
  o: [Que los de mejores notas son peores en deporte, Que no hay relación, Que los de mejores notas son mejores en deporte]
  x: "Quien entró con malas notas entró por el deporte. Mirar solo a los admitidos es controlar un efecto común, y eso fabrica una relación."
confunde:
  - [omitida, "Esa ficha calcula cuánto se tuerce una regresión al dejar fuera una causa común."]
  - [malos, "Esa ficha muestra en una regresión lo que pasa al agregar un mediador o un efecto común."]
---
## Notación
- $T\to Y$ | **Una flecha.** Cambiar $T$ cambia $Y$, sin que importe por qué. | programa y empleo
- $T\leftarrow X\to Y$ | **Causa común,** o confusor. | ganas de trabajar
- $T\to X\to Y$ | **Paso intermedio,** o mediador. | lo que aprendió en el curso
- $T\to X\leftarrow Y$ | **Efecto común,** o colisionador. | estar en un registro al que entran inscritos y empleados
- controlar $X$ | **Comparar solo a quienes tienen el mismo $X$.** También si lo haces sin querer, al filtrar la base. | mirar solo a los que contestaron

## Definición y supuestos
Un diagrama es una lista de creencias puesta en dibujo. Cada flecha dice "esto influye en aquello". **Cada flecha que falta es una afirmación más fuerte:** dice que no influye nada.

Para las cuentas se usan relaciones en línea recta, con ruidos $U$, $V$ y $W$ independientes entre sí y de lo demás. La conclusión sobre qué controlar no depende de eso, pero la línea recta deja verla con álgebra.

Los datos no dicen cuál diagrama es el correcto. Los tres pueden dar la misma nube de puntos. Lo tienes que decidir con lo que sabes del tema.

## Teorema
### a. Causa común
Si $T=aX+U$ y $Y=\tau T+bX+V$, entonces
$$\frac{\operatorname{Cov}(T,Y)}{V(T)}=\tau+ab\,\frac{V(X)}{V(T)}$$
Con $X$ fija, queda $\tau$.
### b. Paso intermedio
Si $X=aT+U$ y $Y=cT+bX+V$, el efecto completo es $c+ab$. Con $X$ fija queda solo $c$.
### c. Efecto común
Si $T$ e $Y$ son independientes con varianza $\sigma^2$, y $X=T+Y$, entonces, al quitar lo que explica $X$,
$$\operatorname{Cov}\bigl(T-\tfrac12X,\,Y-\tfrac12X\bigr)=-\frac{\sigma^2}2$$

## Demostración
### 1. La causa común
La covarianza se reparte, y $T$ no tiene relación con $V$:
$$\operatorname{Cov}(T,Y)=\tau V(T)+b\operatorname{Cov}(T,X)$$
Como $T=aX+U$, $\operatorname{Cov}(T,X)=aV(X)$. Se divide entre $V(T)$. Con $X$ fija, $bX$ es una constante y ya no entra en ninguna covarianza: queda $\tau$. **Queda probado (a).** El término que sobra es el sesgo de selección escrito con pendientes.
:::usa covarianza
La covarianza se reparte en las sumas, y una constante no covaría con nada.
:::
:::cuenta Con números
$\tau=0$, $a=b=1$, $V(X)=V(U)=1$. Entonces $V(T)=2$ y la pendiente es $\tfrac12$. No hay ningún efecto y parece que sí.
:::
### 2. El paso intermedio
Reemplaza $X$ en la segunda ecuación:
$$Y=cT+b(aT+U)+V=(c+ab)T+bU+V$$
Subir $T$ en 1 sube $Y$ en $c+ab$. Si fijas $X$, el camino que pasa por $X$ queda tapado y solo se ve $c$. **Queda probado (b).**
:::usa contrafactual
Un efecto es lo que cambia en $Y$ cuando cambias $T$.
:::
:::cuenta Con números
Un curso sube 2 puntos el conocimiento ($a=2$), y cada punto da 3 soles ($b=3$). Si no actúa por otra vía ($c=0$), el efecto es 6. Controlando el conocimiento sale 0.
:::
### 3. El efecto común
Abre el producto. $\operatorname{Cov}(T,Y)=0$, $\operatorname{Cov}(T,X)=\operatorname{Cov}(Y,X)=\sigma^2$ y $V(X)=2\sigma^2$:
$$\begin{aligned}&0-\tfrac12\sigma^2-\tfrac12\sigma^2+\tfrac14\cdot2\sigma^2\\[4pt]&\quad=-\tfrac12\sigma^2\end{aligned}$$
**Queda probado (c).** No había ninguna relación y controlar la creó. Se entiende sin cuentas: si sabes la suma, más de uno obliga a menos del otro.
:::usa covarianza
La covarianza se reparte en las sumas.
:::
:::cuenta Con dos monedas
Son independientes. Pero si te digo que salió al menos una cara, y la primera fue sello, la segunda es cara seguro.
:::

## Un ejemplo resuelto
Quieres saber si un programa de becas mejora las notas. Tienes, por alumno: ingreso de la familia, horas de estudio después de la beca, y si respondió la encuesta final. ¿Qué controlas?

**El ingreso familiar.** Influye en quién recibe la beca y en las notas. Es causa común: se controla.

**Las horas de estudio después de la beca.** La beca pudo darle tiempo para estudiar. Es un paso intermedio: si lo controlas, borras parte del efecto.

**Haber respondido la encuesta.** Los becados responden más, y los de buenas notas también. Es un efecto común. Si analizas solo a los que respondieron, ya lo controlaste sin querer.
:::nota Una regla que ayuda
Desconfía de controlar cualquier cosa que se midió después del programa.
:::

## Problemas
### ¿Qué papel tiene?
Estudias si ver noticias aumenta la participación electoral. La edad hace que la gente vea más noticias y que vote más. ¿Qué haces con la edad?
:::opciones
- La controlo, es una causa común :: Correcto. Sin ella, parte de lo que ves es edad.
- No la controlo, es un paso intermedio :: Las noticias no cambian la edad de nadie. La flecha sale de la edad.
- Da igual :: Si la dejas fuera, le cargas a las noticias el efecto de la edad.
:::
:::pista
Dibuja las flechas que salen de la edad.
:::
:::solución
De la edad salen dos flechas. Es causa común y se controla.
:::
### El sesgo con números
$T=2X+U$, $Y=3X+V$ y el programa no tiene ningún efecto. $V(X)=1$ y $V(U)=4$. ¿Qué pendiente sale al relacionar $Y$ con $T$ sin controlar $X$?
:::respuesta 0.75
Correcto. Todo ese 0.75 es de X.
:::
:::si 6
Falta dividir entre la varianza de T.
:::
:::si 1.5
La varianza de T es 4 × 1 + 4 = 8, no 4.
:::
:::si 0
Ese es el efecto real. Te pido lo que verías.
:::
:::pista
Usa (a) con $\tau=0$, $a=2$, $b=3$.
:::
:::solución
$V(T)=2^2\cdot1+4=8$, y $2\cdot3\cdot\tfrac18=0.75$.
:::
### Dos monedas
Lanzas dos monedas. Alguien te dice que salió al menos una cara. ¿Cuál es la probabilidad de que la primera sea cara?
:::respuesta 0.6667
Correcto: 2 de los 3 casos que quedan.
:::
:::si 0.5
Eso era antes de saberlo. Se descartó sello y sello.
:::
:::si 0.75
Esa es la probabilidad de que haya al menos una cara.
:::
:::pista
Escribe los cuatro resultados y tacha uno.
:::
:::solución
Quedan CC, CS y SC. En dos la primera es cara. Y si además te dicen que la segunda fue cara, baja a $\tfrac12$. Entonces, dado "al menos una", las monedas ya no son independientes.
:::
### Por qué el sorteo corta las flechas
Explica con el diagrama por qué, si $T$ se decide por sorteo, no hace falta controlar ninguna causa común. Después demuestra que en (a) el sesgo vale cero.
:::pista
¿Qué flechas pueden llegar a $T$ si la decide una moneda?
:::
:::solución
A $T$ solo le llega la flecha del sorteo, así que ninguna variable puede causar a la vez $T$ e $Y$. En (a), que $X$ no influya en $T$ es $a=0$, y el segundo término desaparece. Aun así puede convenir controlar $X$: explica parte de $Y$ y achica el error estándar.
:::

## Cuándo no vale
- **Si el diagrama está mal, la conclusión también.** Escribe qué flechas dejaste fuera y por qué.
- **Una misma variable puede tener dos papeles.** Un ingreso medido a mitad del programa es a la vez causa y consecuencia.
- **No sirve para ciclos.** Si $T$ causa $Y$ y después $Y$ causa $T$, hay que dibujar cada momento por separado.

## En R
```r
set.seed(1)
nota <- rnorm(5000); deporte <- rnorm(5000)
entra <- nota + deporte > 1
cor(nota, deporte)                 # casi 0
cor(nota[entra], deporte[entra])   # claramente negativa
```

## Para el informe
"Se controla por edad, sexo e ingreso previo, que influyen en la inscripción y en el resultado. No se controla por horas de estudio, que el programa pudo cambiar."

## Dónde leerlo
- Huntington-Klein, <i lang="en">The Effect</i>, capítulos 6 a 8. La versión web es gratuita.
- Hernán y Robins, <i lang="en">Causal Inference: What If</i>, capítulo 6.

## Explícalo sin mirar
1. Los tres dibujos y qué hacer con $X$ en cada uno.
1. Por qué filtrar la base ya es controlar.
1. Qué afirma una flecha que falta.
1. Por qué un sorteo hace innecesario controlar.
