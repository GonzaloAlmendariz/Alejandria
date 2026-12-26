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
  - [malos, "**\"Conviene controlar todo lo que se relaciona con las dos variables.\"** Es falso. Conviene con las causas comunes. Con un paso intermedio se borra parte del efecto, y con un efecto común se crea una relación. La otra ficha lo muestra en una regresión."]
  - [omitida, "Esa ficha calcula el sesgo de una regresión que deja fuera una causa común."]
---
## Notación
Una flecha se lee "influye en". Los diagramas usan tres letras:
:::anota
$$\n{1}{T}\to\n{2}{Y}\qquad\n{3}{X}$$
1 arriba | lo que haces: el programa
2 abajo | lo que te importa: conseguir empleo
3 arriba | otra cosa que quizá haya que controlar
:::

- $T\to Y$ | **Una flecha.** Cambiar $T$ cambia $Y$, sin que importe por qué. | programa y empleo
- $T\leftarrow X\to Y$ | **Causa común,** o confusor. | ganas de trabajar
- $T\to X\to Y$ | **Paso intermedio,** o mediador. | lo que aprendió en el curso
- $T\to X\leftarrow Y$ | **Efecto común,** o colisionador. | estar en un registro al que entran inscritos y empleados
- controlar $X$ | **Comparar solo a quienes tienen el mismo $X$.** También si lo haces sin querer, al filtrar la base. | mirar solo a los que contestaron
- $a,\;b,\;c$ | **La fuerza de cada flecha:** cuánto cambia una variable cuando la anterior sube en 1. |
- $\tau$ | **El efecto de $T$ en $Y$.** |
- $U,\;V,\;W$ | **Ruidos:** todo lo demás que influye. $V(X)$, con paréntesis, es la varianza. |

### Símbolos de fichas anteriores
- $\sigma^2$ | **Una varianza.** En (c), la misma para $T$ y para $Y$. |

## Definición y supuestos
Un diagrama muestra lo que supones sobre las causas. Cada flecha dice "esto influye en aquello". **Cada flecha que falta es una afirmación más fuerte:** dice que no influye nada.

Para las cuentas se usan relaciones en línea recta, con ruidos $U$, $V$ y $W$ independientes entre sí y de lo demás. La conclusión sobre qué controlar no depende de eso, pero la línea recta deja verla con álgebra.

Los datos no dicen cuál diagrama es el correcto. Los tres pueden dar la misma nube de puntos. La decisión depende de lo que sabes del tema.

## Teorema
### a. Causa común
Las ganas $X$ influyen en las otras dos:
:::anota
$$\begin{aligned}T&=\n{1}{aX}+\n{2}{U}\\Y&=\n{3}{\tau T}+bX+V\end{aligned}$$
1 arriba | las ganas llevan a inscribirse
2 arriba | todo lo demás
3 abajo | lo que hace el programa
:::
Entonces
:::anota
$$\frac{\operatorname{Cov}(T,Y)}{V(T)}=\n{1}{\tau}+\n{2}{ab\,\frac{V(X)}{V(T)}}$$
1 abajo | el efecto
2 arriba | lo que agrega la causa común
:::
Con $X$ fija, queda $\tau$.
### b. Paso intermedio
Si $X=aT+U$ y $Y=cT+bX+V$, el efecto completo es $c+ab$. Con $X$ fija queda solo $c$.
### c. Efecto común
Si $T$ e $Y$ son independientes con varianza $\sigma^2$, y $X=T+Y$, entonces, al quitar lo que explica $X$,
:::anota
$$\operatorname{Cov}\bigl(\n{1}{T-\tfrac12X},\,Y-\tfrac12X\bigr)=\n{2}{-\frac{\sigma^2}2}$$
1 arriba | lo que $X$ no dice de $T$
2 abajo | negativa, y no había ninguna relación
:::

## Demostración
**El plan.** Un diagrama no se puede calcular, así que cada flecha se escribe como un coeficiente. Con esas ecuaciones se ve cómo se mueven juntas $T$ e $Y$ sin controlar $X$ y con $X$ controlada. Son tres casos, y en cada uno controlar hace algo distinto: quita un sesgo, borra parte del efecto o crea una relación.

### 1. Demostración para la causa común
La covarianza se reparte, y $T$ no tiene relación con $V$:
:::anota
$$\operatorname{Cov}(T,Y)=\n{1}{\tau V(T)}+\n{2}{b\operatorname{Cov}(T,X)}$$
1 arriba | lo que viene del programa
2 abajo | lo que viene de las ganas
:::
Como $T=aX+U$, $\operatorname{Cov}(T,X)=aV(X)$. Se divide entre $V(T)$. Con $X$ fija, $bX$ es una constante y ya no entra en ninguna covarianza: queda $\tau$. **Queda probado (a).** El término que sobra es el sesgo de selección escrito con pendientes.
:::usa covarianza ficha
La covarianza se reparte en las sumas, y una constante no covaría con nada.
:::
:::cuenta Con números
$\tau=0$, $a=b=1$, $V(X)=V(U)=1$. Entonces $V(T)=2$ y la pendiente es $\tfrac12$. No hay ningún efecto y parece que sí.
:::
### 2. Demostración para el paso intermedio
Reemplaza $X$ en la segunda ecuación:
:::anota
$$Y=cT+b(\n{1}{aT+U})+V=(\n{2}{c+ab})T+bU+V$$
1 arriba | esto es $X$
2 abajo | camino directo más el que pasa por $X$
:::
Subir $T$ en 1 sube $Y$ en $c+ab$. Si fijas $X$, el camino que pasa por $X$ queda bloqueado y solo se ve $c$. **Queda probado (b).**
:::usa contrafactual ficha
Un efecto es lo que cambia en $Y$ cuando cambias $T$.
:::
:::cuenta Con números
Un curso sube 2 puntos el conocimiento ($a=2$), y cada punto da 3 soles ($b=3$). Si no actúa por otra vía ($c=0$), el efecto es 6. Controlando el conocimiento sale 0.
:::
### 3. Demostración para el efecto común
Abre el producto. $\operatorname{Cov}(T,Y)=0$, $\operatorname{Cov}(T,X)=\operatorname{Cov}(Y,X)=\sigma^2$ y $V(X)=2\sigma^2$:
:::anota
$$\begin{aligned}&\n{1}{0}-\tfrac12\sigma^2-\tfrac12\sigma^2+\tfrac14\cdot2\sigma^2\\[4pt]&\quad=\n{2}{-\tfrac12\sigma^2}\end{aligned}$$
1 arriba | solas, no tenían relación
2 abajo | la produjo el control
:::
**Queda probado (c).** No había ninguna relación y controlar la creó. El motivo es simple: si sabes la suma, más de uno obliga a menos del otro.
:::usa covarianza ficha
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
:::nota Variables medidas después del programa
Una variable medida después del programa casi nunca se debe controlar.
:::

## Problemas
### Papel de la edad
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
### Pendiente con una causa común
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
Ese es el efecto real. Se pide la pendiente que verías.
:::
:::pista
Usa (a) con $\tau=0$, $a=2$, $b=3$.
:::
:::solución
:::anota
$$\n{1}{0}+\n{2}{2\cdot3}\cdot\frac{\n{3}{1}}{\n{4}{8}}=0.75$$
1 arriba | el efecto real
2 abajo | las dos flechas que salen de $X$
3 arriba | $V(X)$
4 abajo | $V(T)$: 4 por 1, más 4
:::
:::
### Probabilidad con dos monedas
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
:::anota
$$P(\text{primera cara}\mid\text{al menos una})=\frac{\n{1}{2}}{\n{2}{3}}$$
1 arriba | CC y CS
2 abajo | CC, CS y SC: se tacha SS
:::
Y si además te dicen que la segunda fue cara, baja a $\tfrac12$. Entonces, dado "al menos una", las monedas ya no son independientes.
:::
### Diagrama con sorteo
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
- **El diagrama tiene muchas variables.** Hay que seguir los caminos enteros, no de a tres: [[camino-abierto]]. Para armarlo con un equipo está [[dibujar-diagrama]].

## En R
```r
set.seed(1)
nota <- rnorm(5000); deporte <- rnorm(5000)
entra <- nota + deporte > 1
cor(nota, deporte)                 # casi 0
cor(nota[entra], deporte[entra])   # claramente negativa
```

## Para el informe
:::anota
"{1:Se controla por edad, sexo e ingreso previo}, que influyen en la inscripción y en el resultado. No se controla por horas de estudio, {2:que el programa pudo cambiar}."
1 arriba | causas comunes: ya estaban antes del programa
2 abajo | paso intermedio: no se controla
:::

## Dónde leerlo
- Huntington-Klein, <i lang="en">The Effect</i>, capítulos 6 a 8. La versión web es gratuita.
- Hernán y Robins, <i lang="en">Causal Inference: What If</i>, capítulo 6.

## Explícalo sin mirar
1. Los tres dibujos y qué hacer con $X$ en cada uno.
1. Por qué filtrar la base ya es controlar.
1. Qué afirma una flecha que falta.
1. Por qué un sorteo hace innecesario controlar.
