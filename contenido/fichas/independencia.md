---
en: independence
simbolos: ["P(A∩B)=P(A)P(B)"]
alias: [sucesos independientes, independencia estadística, eventos independientes, dependientes, mutuamente excluyentes, sucesos incompatibles]
preguntas: ["¿Una cosa tiene que ver con la otra?", "¿Puedo multiplicar las probabilidades?"]
respuesta: Dos cosas son independientes si saber una no cambia la probabilidad de la otra.
formula: 'P(A\cap B)=P(A)\,P(B)'
figura: cuadro
confunde:
  - [condicional, "Condicionar es una cuenta que siempre puedes hacer. La independencia es el caso en que esa cuenta no cambia nada."]
  - [covarianza, "Covarianza cero solo dice que no hay relación en línea recta. La independencia pide mucho más."]
---
## La idea
Lanzas una moneda y sorteas un hogar. Saber que salió cara no te dice nada sobre el hogar. Eso es independencia:
$$P(A\mid B)=P(A)$$
Al multiplicar por $P(B)$ aparece la forma que más se usa, la del recuadro de arriba. Tiene una ventaja: trata igual a $A$ y a $B$, así que si una es independiente de la otra, también vale al revés.

**Solo si son independientes puedes multiplicar las probabilidades sueltas.** Si no, la segunda tiene que ser condicional: $P(B)\,P(A\mid B)$.

En La Ciudad, el 29 % de los hogares gasta menos de 16 soles. En el distrito 1 es el 70 %. Saber el distrito cambia la probabilidad, así que gasto y distrito no son independientes.

**Que no puedan ocurrir juntas no es independencia.** Un hogar no puede vivir en el distrito 1 y en el 4. Si sabes que vive en el 1, la probabilidad del 4 cae de 25 % a cero. Es la dependencia más fuerte que hay.

Para **variables**, la condición tiene que cumplirse para todos sus valores. Entonces $E(XY)=E(X)E(Y)$ y la covarianza es cero:
$$\begin{aligned}E(XY)&=\sum_x\sum_yxy\,P(X=x)P(Y=y)\\[6pt]&=\sum_xx\,P(X=x)\sum_yy\,P(Y=y)\end{aligned}$$

## Problemas
### Tres llamadas
Cada llamada tiene probabilidad 0.4 de que contesten, y supones que las llamadas son independientes. Haces tres. ¿Cuál es la probabilidad de que contesten al menos una vez?
:::respuesta 0.784
Correcto.
:::
:::si 1.2
Sumaste, y una probabilidad no puede pasar de 1. Las veces en que contestan dos se contaron doble.
:::
:::si 0.064
Esa es la de que contesten las tres.
:::
:::si 0.216
Esa es la de que no contesten nunca. Falta restarla de 1.
:::
:::pista
Es más fácil calcular lo contrario: que no contesten ninguna.
:::
:::solución
$1-0.6^3=1-0.216=0.784$. En la práctica quien no contesta la primera suele ser de los que nunca contestan, así que la cifra real será menor.
:::
### ¿Son independientes?
Sacas dos hogares de una lista de 10, sin devolver el primero. ¿Son independientes "el primero vive en el centro" y "el segundo vive en el centro"?
:::opciones
- No, porque el primero cambia lo que queda en la lista :: Correcto. Con 4 del centro entre 10, la segunda probabilidad es 3/9 o 4/9 según qué salió.
- Sí, porque los dos salieron al azar :: El azar no basta. La lista del segundo sorteo ya no es la misma.
- Sí, porque los dos tienen la misma probabilidad :: La tienen, 4/10, antes de saber nada. Pero saber el primero cambia la del segundo.
:::
:::pista
Pon números: 4 de los 10 viven en el centro.
:::
:::solución
No lo son. Con una lista de 10 000 la diferencia sería tan chica que se puede ignorar. Es la misma razón por la que existe la [[fpc|corrección por población finita]].
:::

## Cuándo no vale
- **Vecinos, alumnos de una misma aula o respuestas de una misma persona** casi nunca son independientes. Tratarlas como si lo fueran da errores estándar demasiado chicos: ve [[icc|correlación intraclase]].
- **De dos en dos no alcanza.** Tres sucesos pueden ser independientes por parejas y no serlo los tres juntos.

## En R
```r
1 - 0.6^3                     # 0.784
1 - pbinom(0, 3, 0.4)         # 0.784
```

## Dónde leerlo
@lohr(A.3) la define junto con la probabilidad condicional.
