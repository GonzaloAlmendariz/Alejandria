---
en: shadow price, duality
simbolos: []
alias: [precio sombra, shadow price, dualidad, valor marginal de un recurso, holgura, costo de oportunidad de un recurso, valor de una hora más]
preguntas: ["¿Cuánto gano si consigo una hora más?", "¿Qué recurso conviene ampliar primero?"]
respuesta: "Es lo que mejora el total con una unidad más de un recurso escaso. Si el recurso sobra, vale cero."
formula: |
  $$T=\n{1}{100a}+\n{2}{110b}+\n{3}{45c}$$
  1 abajo | las horas de capacitador por su precio
  2 arriba | las horas de vehículo por su precio
  3 abajo | los días de local por su precio
  lee | el total del mejor plan se reparte entre los recursos que lo hicieron posible.
figura: precio-sombra
apuesta:
  p: "El mejor plan usa todas las horas de vehículo y deja libre el local 15 días. ¿Cuánto mejora el plan con un día más de local?"
  o: ["Nada", "Un poco", "Lo que rinde un taller"]
  x: "Si ya sobra, tener más no cambia nada."
confunde:
  - [costo-capital, "Es lo que se paga por usar dinero ajeno. El precio sombra no lo cobra nadie: sale del plan."]
  - [lagrange, "El multiplicador de allí es la misma idea: cuánto mejora el resultado si el límite se afloja un poco."]
---
## Notación
Se sigue con el plan de talleres y visitas de [[reparto-lineal]]: 30 talleres y 40 visitas llegan a 1700 personas.

- $a$ | **Precio sombra de una hora de capacitador,** en personas. | $13.33$
- $b$ | **Precio sombra de una hora de vehículo.** | $3.33$
- $c$ | **Precio sombra de un día de local.** | $0$

### Símbolos de fichas anteriores
- $t,\;v$ | **Talleres y visitas por mes.** | $30,\;40$
- $T$ | **Personas a las que llega el plan.** $T=30t+20v$. | $1\,700$

## Definición y supuestos
Se busca un precio para cada recurso, con dos reglas:

1. Ningún precio es negativo.
1. **Cada actividad cuesta, en recursos, al menos lo que rinde.**

:::anota
$$\n{1}{2a+b+c}\ge\n{2}{30}\qquad a+2b\ge20$$
1 abajo | recursos de un taller, a sus precios
2 arriba | personas a las que llega
:::

La segunda regla es la de la visita, que usa una hora de capacitador y dos de vehículo. Siguen valiendo los supuestos del plan: todo es proporcional y se admiten fracciones.

## Teorema
### a. Los precios dan un techo
Con precios que cumplen las reglas, ningún plan posible llega a más de $100a+110b+45c$ personas.
### b. Si el plan toca el techo, los dos son óptimos
Cuando un plan llega justo a ese número, no hay un plan mejor ni un techo más bajo.
### c. Lo que sobra vale cero
En ese caso, un recurso que no se usa completo tiene precio cero.
### d. Una hora más suma como mucho su precio
Con una hora más de capacitador, el mejor plan mejora a lo más en $a$.

## Demostración
**El plan.** Se pone precio a lo que gasta cada actividad. Como cada una cuesta al menos lo que rinde, el total de personas no puede pasar del valor de todos los recursos.

### 1. El techo
Lo que rinde un plan es menor o igual que el valor de los recursos que gasta:
:::anota
$$30t+20v\;\le\;\n{1}{a(2t+v)}+\n{2}{b(t+2v)}+\n{3}{c\,t}$$
1 abajo | horas de capacitador que usa
2 arriba | horas de vehículo que usa
3 abajo | días de local que usa
:::
Lo que usa no pasa de lo que hay: 100, 110 y 45. Como los precios no son negativos, el lado derecho no pasa de $100a+110b+45c$. **Queda probado (a).**
:::cuenta Un techo fácil
Con $a=20$, $b=0$ y $c=0$ se cumplen las reglas: $40\ge30$ y $20\ge20$. El techo es 2000 personas. Todavía no se conoce el mejor plan y ya se sabe que no llega a más.
:::
### 2. El techo que se toca
Si un plan llega al techo, otro plan no puede superarlo, por (a). Y otro techo no puede ser menor, porque ese plan lo pasaría. **Queda probado (b).**
:::cuenta Los precios del ejemplo
Con $a=40/3$, $b=10/3$ y $c=0$, el taller cuesta $80/3+10/3=30$ y la visita, $40/3+20/3=20$. El techo es $4000/3+1100/3=1700$. El plan de 30 talleres y 40 visitas llega justo ahí.
:::
### 3. Lo que sobra
Si el plan toca el techo, ninguna desigualdad del paso 1 dejó diferencia. En la del local, eso es
:::anota
$$c\,(\n{1}{45-t})=0$$
1 abajo | días que sobran
:::
Si sobran días, $c$ tiene que ser cero. Con los demás recursos ocurre igual. **Queda probado (c).**
:::cuenta El local
Se usan 30 de 45 días. Sobran 15, y $15c=0$ obliga a $c=0$.
:::
### 4. Una hora más
Con 101 horas, las reglas de los precios no cambian: dependen de lo que usa cada actividad, no de cuánto hay. El techo pasa a $101a+110b+45c$, que es $a$ más que antes. Por (a), el nuevo plan no lo supera. **Queda probado (d).**
:::cuenta Con 101 horas
La esquina se mueve a 30.67 talleres y 39.67 visitas. Llegan a 1713.33 personas: 13.33 más, el precio completo.
:::

## Un ejemplo resuelto
**Un donante ofrece pagar horas extra. ¿De qué recurso?**

| Recurso | Personas por hora más | Cuesta la hora | Soles por persona |
|:--|--:|--:|--:|
| Capacitador | 13.33 | 40 | **3** |
| Vehículo | 3.33 | 25 | 7.5 |

:::anota
$$\frac{\n{1}{40}}{\n{2}{13.33}}=3$$
1 arriba | soles por hora
2 abajo | personas que agrega
:::
Conviene pagar capacitadores, aunque su hora sea más cara.

**¿Hasta dónde?** El precio vale mientras el plan siga en el cruce de los mismos dos límites. Aquí, entre 55 y 122.5 horas de capacitador. Con 122.5 se llega a 45 talleres y el local ya no alcanza. Desde ahí, otra hora no agrega nada.

## Problemas
### Costo de una persona más
Una hora más de personal permite atender a 8 personas adicionales. La hora extra cuesta 60 soles. ¿Cuánto cuesta cada persona adicional?
:::respuesta 7.5 0.001 soles
Correcto.
:::
:::si 480
Multiplicaste. Se busca el costo de una sola persona.
:::
:::pista
Soles entre personas.
:::
:::solución
$60/8=7.5$ soles.
:::
### Mejora dentro del rango
Un metro más de almacén vale 25 soles de ganancia al mes. Ese precio sirve hasta 40 metros más. ¿Cuánto mejora la ganancia con 30 metros?
:::respuesta 750 0.5 soles
Correcto.
:::
:::si 1000
Usaste los 40 metros del límite. Se agregan 30.
:::
:::pista
El aumento está dentro del rango.
:::
:::solución
$25\cdot30=750$ soles. Con 60 metros la cuenta ya no serviría: después de los 40, cada metro vale menos.
:::
### Techo para un plan
Un plan rinde $3x+2y$ y tiene un solo límite: $x+y\le10$. Si cada unidad del recurso vale 3, ¿qué techo da ese precio?
:::respuesta 30 0.001
Correcto. Con $x=10$ se llega justo a 30, así que ese es el mejor plan.
:::
:::si 20
Con precio 2, la primera actividad rendiría más de lo que cuesta. Ese precio no cumple la regla.
:::
:::pista
El precio por la cantidad que hay.
:::
:::solución
$3\cdot10=30$.
:::
### Compra de lo que sobra
El mejor plan deja libre el 20 % del almacén. Un proveedor ofrece más espacio con 90 % de descuento. ¿Qué conviene?
:::opciones
- No comprarlo :: Correcto. Ya sobra, así que más espacio no mejora el plan.
- Comprarlo, porque está muy barato :: Barato sigue siendo más que cero, que es lo que vale para este plan.
- Comprar solo la mitad :: Tampoco esa mitad se usaría.
:::
:::pista
¿Cuál es el precio sombra de lo que sobra?
:::
:::solución
Cero. Convendría mirar qué otro recurso se acabó primero.
:::
### Actividad que no se hace
Un plan toca el techo de unos precios. Una de las actividades cuesta, a esos precios, más de lo que rinde. Demuestra que ese plan no la hace.
:::pista
Mira la primera desigualdad de la demostración.
:::
:::solución
Lo que rinde el plan es menor o igual que el valor de lo que gasta. Si toca el techo, son iguales. Cada actividad aporta a la diferencia su cantidad por lo que le falta para pagarse. Todas esas partes son cero o positivas y suman cero, así que cada una es cero. En la actividad que no se paga, la cantidad tiene que ser cero.
:::

## Cuándo no vale
- **Fuera del rango.** El precio sombra es para cambios pequeños, y el programa dice hasta dónde sirve.
- **Cambian dos recursos a la vez.** Hay que resolver de nuevo.
- **Tres límites se cruzan en la misma esquina.** El precio de subir puede ser distinto del de bajar.
- **Las cantidades son enteras.** Una hora más puede no cambiar nada y diez cambiarlo todo.
- **No es un precio de mercado.** Depende del plan y de lo que se decidió maximizar.

## En R
```r
library(lpSolve)
usa <- rbind(c(2, 1), c(1, 2), c(1, 0))
r <- lp("max", c(30, 20), usa, "<=", c(100, 110, 45), compute.sens = TRUE)
round(r$duals[1:3], 2)                         # 13.33, 3.33 y 0
c(r$duals.from[1], r$duals.to[1])              # sirve de 55 a 122.5 horas
lp("max", c(30, 20), usa, "<=", c(101, 110, 45))$objval - r$objval   # 13.33
```

## Para el informe
"Una hora más de capacitador permite llegar a 13 personas adicionales y una de vehículo, a 3. A los costos actuales, conviene ampliar primero las horas de capacitador. La estimación sirve hasta 122 horas por mes."

## Dónde leerlo
Las <a href="https://www.brunel.ac.uk/~mastjjb/jeb/or/lpsens.html" target="_blank" rel="noreferrer">notas de J. E. Beasley sobre sensibilidad</a> explican cómo leer estos precios y sus rangos en la salida de un programa. El <a href="https://ocw.mit.edu/courses/15-053-optimization-methods-in-management-science-spring-2013/f545165925c65b805a9be141cf52f05e_MIT15_053S13_tut05.pdf" target="_blank" rel="noreferrer">material del curso 15.053 del MIT</a> los calcula a mano con un ejemplo de dos productos. En inglés.

## Explícalo sin mirar
1. Qué significa el precio sombra de una hora.
1. Por qué un recurso que sobra vale cero.
1. Hasta dónde se puede usar el precio.
:::modelo Qué significa el precio sombra de una hora.
Es cuánto mejora el mejor plan si se consigue una hora más y se vuelve a repartir todo. No es lo que cuesta esa hora, sino lo más que convendría pagar por ella, medido en lo que se quiere lograr.
- Se compara el mejor plan antes y después.
- Está en las unidades del objetivo, como personas.
- Sirve para decidir qué recurso ampliar.
falta | Que solo vale dentro de un rango.
:::
