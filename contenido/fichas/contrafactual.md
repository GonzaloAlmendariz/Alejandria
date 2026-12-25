---
en: counterfactual, potential outcomes
simbolos: ["Y(1)", "Y(0)", "τ", ATE, ATT]
alias: [resultados potenciales, efecto causal, efecto promedio, efecto del programa, efecto en los tratados, average treatment effect, impacto]
preguntas: ["¿Funcionó el programa?", "¿Qué habría pasado sin el programa?", "Tengo antes y después, pero sin grupo de control, ¿alcanza?"]
respuesta: "Es lo que le habría pasado a la misma gente, en el mismo momento, si no hubiera recibido el programa. Nunca se ve."
formula: |
  $$\n{1}{\tau_i}=\n{2}{Y_i(1)}-\n{3}{Y_i(0)}$$
  1 arriba | el efecto en la persona $i$
  2 abajo | lo que le pasa con el programa
  3 arriba | lo que le habría pasado sin él
  lee | el efecto en una persona es su resultado con el programa menos el que tendría sin él.
figura: contrafactual
apuesta:
  p: "Un programa se entrega a las dos casas más pobres y las ayuda a las dos. Comparas su gasto con el de las otras dos. ¿Qué es más probable que veas?"
  o: [Que gastan menos que las otras, Que gastan más que las otras, Que gastan lo mismo]
  x: "Ya gastaban mucho menos antes. El programa las ayuda, pero no alcanza a borrar esa distancia. Lo que ves mezcla las dos cosas."
confunde:
  - [sesgo-seleccion, "**\"El contrafactual es cómo estaba la gente antes del programa.\"** Es falso. Es cómo estaría ahora sin él, y mientras tanto pudieron cambiar otras cosas. El sesgo de selección es el error de reemplazarlo con un grupo distinto."]
  - [esperanza, "Un efecto promedio es el promedio de muchos efectos. Puede ser cero aunque a unos los ayude y a otros los perjudique."]
  - [adicionalidad, "Esa usa el contrafactual para corregir una cifra ya reportada, como 1000 empleos creados."]
---
## Notación
Son las cuatro casas del capítulo 1. Ahora cada una tiene dos gastos posibles, y solo uno llega a ocurrir.
:::anota
$$Y_{\n{1}{A}}(\n{2}{1})=\n{3}{5}$$
1 abajo | de qué casa hablas
2 arriba | 1 con el programa, 0 sin él; no es multiplicar
3 abajo | lo que gastaría
:::

| Casa | Sin programa | Con programa | Efecto |
|:--|--:|--:|--:|
| A | 2 | 5 | 3 |
| B | 4 | 6 | 2 |
| C | 6 | 7 | 1 |
| D | 8 | 8 | 0 |

- $Y_i(1)$ | **Lo que le pasaría a $i$ con el programa.** Existe aunque no lo reciba. | $Y_A(1)=5$
- $Y_i(0)$ | **Lo que le pasaría sin él.** | $Y_A(0)=2$
- $T_i$ | **Si lo recibió:** 1 si sí, 0 si no. | si reciben A y B, $T_A=1$ y $T_C=0$
- $Y_i$ | **Lo que se observa.** | $Y_A=5,\;Y_C=6$
- $\tau_i$ | **El efecto en $i$.** No se puede observar. | $\tau_A=3$
- $\tau$ | **El efecto promedio en todos** (ATE, por sus siglas en inglés). | $1.5$
- $\tau_T$ | **El efecto promedio en quienes lo recibieron** (ATT). | con A y B: $2.5$
- $\bar Y(1),\;\bar Y(0)$ | **El promedio si todos recibieran el programa** y si nadie lo recibiera. | $6.5$ y $5$
- $\sigma_1,\;\sigma_0$ | **La desviación estándar** de los gastos con programa y sin él, entre $N$. | $1.12$ y $2.24$

## Definición y supuestos
El efecto de un programa en una persona es la diferencia entre sus dos resultados posibles. Si la casa A recibió el programa:
:::anota
$$\tau_A=\n{1}{5}-\n{2}{\boxed{\;?\;}}$$
1 arriba | lo que gastó: lo ves
2 abajo | lo que habría gastado: no lo verás nunca
:::
**A cada persona siempre le falta un dato.** Es el problema central de toda evaluación, y una muestra más grande no lo resuelve.

Un antes y después tampoco. Usa el pasado como si fuera el contrafactual, y en un año cambian muchas otras cosas.

Para que $Y_i(1)$ y $Y_i(0)$ tengan sentido se supone que:
1. "Recibir el programa" quiere decir lo mismo para todos.
1. Lo que le pasa a $i$ no depende de si otros lo recibieron. Cuando no se cumple hay [[derrames|derrames]].
:::nota Alcance del contrafactual
El contrafactual es que esa persona no lo reciba. Si el programa no existiera, también cambiarían sus vecinos, los precios y muchas cosas más.
:::

## Teorema
### a. Resultado observado
:::anota
$$Y_i=\n{1}{T_i}Y_i(1)+\n{2}{(1-T_i)}Y_i(0)$$
1 arriba | 1 si lo recibió: deja pasar este
2 abajo | entonces este es 0 y borra al otro
:::
### b. Efecto promedio
:::anota
$$\tau=\n{1}{\bar Y(1)}-\n{2}{\bar Y(0)}$$
1 arriba | el promedio, si todos lo recibieran
2 abajo | el promedio, si nadie lo recibiera
:::
### c. Variación del efecto
Aunque conocieras $\bar Y(1)$, $\bar Y(0)$ y las dos varianzas, solo podrías acotar cuánto varía el efecto entre personas:
:::anota
$$(\n{1}{\sigma_1}-\n{2}{\sigma_0})^2\le \n{3}{V(\tau_i)}\le(\sigma_1+\sigma_0)^2$$
1 arriba | cuánto varía la gente con el programa
2 abajo | y sin él
3 arriba | cuánto cambia el efecto de una persona a otra
:::

## Demostración
**El plan.** De cada persona solo se ve uno de sus dos resultados, y su efecto no se puede calcular. Una variable de ceros y unos indica cuál se ve. Los promedios sí se pueden separar, y de ahí sale (b). Para saber cuánto varía el efecto hace falta una covarianza que nadie ve, así que solo se acota.

### 1. Variable de ceros y unos
Prueba con los dos valores de $T_i$:
:::anota
$$\begin{aligned}T_i=1:\quad&1\cdot Y_i(1)+\n{1}{0\cdot Y_i(0)}\\[16pt]T_i=0:\quad&\n{2}{0\cdot Y_i(1)}+1\cdot Y_i(0)\end{aligned}$$
1 derecha | se borra lo que no ocurrió
2 derecha | ahora se borra lo otro
:::
**Queda probado (a).** Funciona como $Z_i$ en el muestreo: una variable de ceros y unos que decide qué se ve.
:::usa sorteado
Allí $Z_i$ decidía a quién ves. Aquí $T_i$ decide cuál de sus dos resultados ves.
:::
:::cuenta En las cuatro casas
Si reciben A y B, ves 5, 6, 6 y 8.
:::
### 2. Resta de promedios
:::anota
$$\tau=\n{1}{\frac1N\sum_{i=1}^{N}}\bigl[\n{2}{Y_i(1)-Y_i(0)}\bigr]=\n{3}{\bar Y(1)-\bar Y(0)}$$
1 abajo | el promedio de todos los efectos
2 arriba | el efecto en cada uno: nunca se ve
3 abajo | dos promedios: estos sí se pueden estimar
:::
Una suma de restas es la resta de las sumas. **Queda probado (b).** Ningún efecto individual se puede conocer, pero los dos promedios sí se pueden estimar.
:::usa sumatorias
Una suma de sumas se puede partir.
:::
:::cuenta En las cuatro casas
$$\tfrac{5+6+7+8}4-5=6.5-5=1.5$$
:::
### 3. Varianza del efecto
Es la varianza de una resta:
:::anota
$$V(\tau_i)=\n{1}{\sigma_1^2+\sigma_0^2}-2\n{2}{\operatorname{Cov}\bigl(Y_i(1),Y_i(0)\bigr)}$$
1 arriba | cada una se ve en un grupo
2 abajo | pide ver las dos cosas en la misma persona
:::
La covarianza no se puede estimar nunca, porque nadie muestra los dos resultados a la vez. Lo único que se sabe es que la correlación va de −1 a 1, así que la covarianza va de $-\sigma_1\sigma_0$ a $\sigma_1\sigma_0$. Al poner los extremos quedan dos cuadrados perfectos. **Queda probado (c).**
:::usa covarianza b
La varianza de una resta, y que la correlación no pasa de 1.
:::
:::cuenta En las cuatro casas
Los efectos 3, 2, 1 y 0 tienen varianza 1.25. Con $\sigma_1^2=1.25$ y $\sigma_0^2=5$, el límite de abajo es $(1.118-2.236)^2=1.25$. Aquí se alcanza porque los dos gastos suben juntos en línea recta.
:::

## Un ejemplo resuelto
Las casas A y B reciben el programa. El mismo año, por una buena cosecha, todas habrían gastado 1 sol más de todos modos. ¿Qué dicen un antes y después y una comparación con C y D?

**Antes y después.** A y B gastaban 3 en promedio.
:::anota
$$\frac{(5+\n{1}{1})+(6+1)}2-\n{2}{3}=3.5$$
1 arriba | la cosecha, que habría llegado igual
2 abajo | lo que gastaban antes
:::

**Contra las otras.** C y D gastan ahora 7 y 9.
:::anota
$$\n{1}{6.5}-\n{2}{8}=-1.5$$
1 arriba | A y B, con el programa
2 abajo | C y D, que siempre gastaron más
:::

**El efecto en A y B** es $(3+2)/2=2.5$. Ninguna de las dos comparaciones lo encontró. La primera le sumó la cosecha y la segunda le restó la distancia que ya había.

## Problemas
### Efecto y diferencia observada
Quienes recibieron un programa gastan 19 en promedio y los demás, 22. Por un registro sabes que, sin el programa, los primeros habrían gastado 16. ¿Cuál es el efecto en ellos?
:::respuesta 3
Correcto. El programa ayudó aunque la comparación simple diga −3.
:::
:::si -3
Esa es la diferencia que se ve. Compara a esa gente con ella misma, sin el programa.
:::
:::si -6
Esa es la distancia que ya había entre los dos grupos.
:::
:::pista
¿Con qué número hay que comparar el 19?
:::
:::solución
:::anota
$$\n{1}{19}-\n{2}{16}=3$$
1 arriba | lo que gastan
2 abajo | lo que habrían gastado ellos mismos
:::
El resto, $16-22=-6$, es sesgo de selección. Los dos suman el $-3$ que se ve.
:::
### Efecto promedio de cero
A la mitad de las personas un programa les suma 4 puntos y a la otra mitad les quita 4. ¿Cuánto vale el efecto promedio?
:::respuesta 0
Correcto. Un promedio de cero no quiere decir que el programa no haga nada.
:::
:::si 4
Promedia también a quienes perdieron.
:::
:::pista
Suma todos los efectos y divide.
:::
:::solución
:::anota
$$\n{1}{\tfrac12\cdot4}+\n{2}{\tfrac12\cdot(-4)}=0$$
1 arriba | la mitad que gana
2 abajo | la mitad que pierde
:::
Por eso conviene decidir de antemano en qué grupos vas a mirar por separado.
:::
### ATE y ATT
Una parte $p$ de la gente recibió el programa. Demuestra que $\tau=p\,\tau_T+(1-p)\,\tau_C$, donde $\tau_C$ es el efecto que habría tenido en los demás. Compruébalo cuando reciben A y B.
:::pista
Es un promedio partido en dos grupos.
:::
:::solución
Es la [[promedio-grupo|esperanza total]] aplicada a $\tau_i$, con $T$ como grupo. En las casas: $\tfrac12\cdot2.5+\tfrac12\cdot0.5=1.5$. Si el programa llega a quienes más ayuda, $\tau_T$ es mayor que $\tau$.
:::
### Efecto constante
Con un programa, el ingreso tiene desviación estándar de 30, y sin él, de 20. ¿Es posible que el efecto haya sido el mismo para todos?
:::opciones
- No, las dos desviaciones serían iguales :: Correcto. Un mismo efecto para todos es una constante. Sumar una constante no cambia la dispersión.
- Sí, si el efecto fue de 10 :: Sumar 10 a todos mueve el promedio, no la desviación.
- No se puede decir nada del efecto :: No se puede calcular, pero sí acotar: su desviación es de al menos 10.
:::
:::pista
Usa el límite de abajo de (c).
:::
:::solución
$V(\tau_i)\ge(30-20)^2=100$. El efecto varía entre personas con una desviación de al menos 10.
:::

## Cuándo no vale
- **Si "no recibir" no está claro.** ¿Comparado con nada, o con el programa anterior? Son dos contrafactuales y dos efectos.
- **Si no se puede imaginar el cambio.** "El efecto de ser mujer" no define qué se cambiaría ni cómo. Conviene preguntar por algo concreto, como el efecto de un nombre en un currículum.
- **El grupo de control solo reemplaza al contrafactual.** Cada método de esta parte da una razón distinta para aceptar ese reemplazo.

## En R
```r
y0 <- c(A = 2, B = 4, C = 6, D = 8)
y1 <- c(A = 5, B = 6, C = 7, D = 8)
mean(y1 - y0)                # 1.5, en todas
mean((y1 - y0)[c("A", "B")]) # 2.5, en quienes lo recibieron
```

## Para el informe
:::anota
"El efecto se define como la diferencia entre el gasto de los hogares con el programa y {1:el que habrían tenido, en los mismos meses, sin él}."
1 abajo | el contrafactual, en palabras simples
:::

## Dónde leerlo
- La evaluación de impacto en la práctica, 2.ª edición, capítulo 3. Es gratuito y está en español.
- Hernán y Robins, <i lang="en">Causal Inference: What If</i>, capítulo 1. Más formal, también gratuito.

## Explícalo sin mirar
1. Por qué una muestra más grande no resuelve el problema de fondo.
1. Qué supone un antes y después.
1. Por qué se puede estimar el efecto promedio y no el de una persona.
1. Por qué el grupo de control no "es" el contrafactual.
