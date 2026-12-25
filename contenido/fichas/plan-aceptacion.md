---
en: acceptance sampling plan, operating characteristic curve
simbolos: []
alias: [plan de aceptación, muestreo de aceptación, inspección de un lote, control de recepción, curva característica de operación, acceptance sampling, OC curve]
preguntas: ["¿Cómo decido si acepto un lote sin revisarlo todo?", "¿Qué tan probable es que pase un lote malo?"]
respuesta: "Se revisan unas pocas unidades de un lote y se acepta si los defectos no pasan de un límite. La curva dice qué tan probable es aceptar cada calidad."
formula: |
  $$P_a=P(\n{1}{X}\le\n{2}{c})$$
  1 abajo | defectos en la muestra
  2 arriba | los que se toleran
  lee | la probabilidad de aceptar el lote es la de encontrar a lo más el número de defectos que se tolera.
figura: plan-aceptacion
apuesta:
  p: "Se revisan 30 unidades y el lote pasa con un defecto o ninguno. Si el 5 % del lote está mal, ¿pasa?"
  o: ["Algo más de la mitad de las veces", "Casi nunca", "Casi siempre"]
  x: "En 30 se esperan 1.5 defectos. Salir con uno o ninguno ocurre 55 de cada 100 veces."
confunde:
  - [lotes, "**\"El lote pasó, entonces tiene a lo más 1 de cada 30 con defecto.\"** Es falso. Que pase dice que no pareció malo, y no cuánto tiene. En la otra ficha se usa la misma idea para distritos y coberturas."]
---
## Notación
Un programa social compra cuadernos y revisa cada lote antes de pagarlo. Son datos inventados.

- $n$ | **Unidades que se revisan** de cada lote. | $30$
- $c$ | **Defectos que se toleran** en la muestra. | $1$
- $p$ | **Parte del lote con defecto.** No se conoce. | $0.05$
- $X$ | **Defectos que salen** en la muestra. |
- $P_a$ | **Probabilidad de aceptar el lote.** | $55.4\,\%$

### Símbolos de fichas anteriores
- $\binom nx$ | **Maneras de elegir** $x$ de $n$. Se lee "ene en equis". | $\binom{30}1=30$

## Definición y supuestos
Un **plan** $(n,c)$ dice: revisa $n$ y acepta si $X\le c$. Si no, rechaza.
1. Las unidades se sacan **al azar de todo el lote,** y no de las cajas de arriba.
1. El lote es mucho más grande que la muestra. Así cada unidad tiene la misma probabilidad $p$ de salir mala.
1. Quien revisa reconoce el defecto.

## Teorema
### a. Probabilidad de aceptar
$$P_a=\sum_{x=0}^c\binom nx p^x(1-p)^{n-x}$$
### b. Calidad
Con el mismo plan, un lote con más defectos se acepta **menos veces** o las mismas.
### c. Plan
Revisar más con el mismo $c$ baja $P_a$. Tolerar más con el mismo $n$ la sube.

## Demostración
**El plan.** Para (a) se cuentan los defectos con la binomial. Para (b) y (c) se usa un truco: a cada unidad se le da un número al azar entre 0 y 1, y es mala si su número es menor que $p$. Con los mismos números se comparan dos lotes o dos planes.

### 1. Contar los defectos
Cada unidad es mala con probabilidad $p$, sin relación con las demás. El número de malas sigue la binomial:
:::anota
$$P(X=x)=\n{1}{\binom nx}\n{2}{p^x(1-p)^{n-x}}$$
1 abajo | cuáles salieron malas
2 arriba | que salgan justo esas
:::
Aceptar es que $X$ sea 0, 1, hasta $c$. Esos casos no ocurren a la vez, así que se suman. **Queda probado (a).**
:::usa binomial ficha
Si cada uno de $n$ casos ocurre con probabilidad $p$, de manera independiente, el número de casos sigue la distribución binomial.
:::
:::cuenta En los cuadernos
Ninguno: $0.95^{30}=21.5\,\%$. Uno: $30\cdot0.05\cdot0.95^{29}=33.9\,\%$. Suman $55.4\,\%$.
:::
### 2. Un lote peor
A cada unidad de la muestra se le da un número $u$ entre 0 y 1. Es mala si $u<p$. Si $p$ sube a $p'$, las que ya eran malas lo siguen siendo, y se agregan algunas:
:::anota
$$\n{1}{X_p}\le\n{2}{X_{p'}}$$
1 abajo | malas con $p$
2 abajo | malas con $p'$, mayor
:::
Cada vez que el lote peor pasa, el mejor también pasa. **Queda probado (b).**
:::cuenta En los cuadernos
Con 10 % de defectos, $4.2+14.1=18.4\,\%$, y con 5 %, $55.4\,\%$.
:::
### 3. Otro plan
Si se revisan más unidades, a las malas que ya había solo se pueden sumar otras. $X$ no baja, y pasar se hace más difícil. Si se tolera un defecto más, todo lo que pasaba sigue pasando. **Queda probado (c).**
:::cuenta En los cuadernos, con 5 % de defectos
Con $(50,1)$ pasa el 27.9 %. Con $(30,2)$, el 81.2 %.
:::

## Un ejemplo resuelto
El programa usa el plan de 30 cuadernos y un defecto. Su **curva** es esta:

| Defectos en el lote | Se acepta |
|--:|--:|
| 1 % | 96.4 % |
| 2 % | 87.9 % |
| 5 % | 55.4 % |
| 10 % | 18.4 % |
| 20 % | 1.1 % |

**La curva se mira antes de comprar.** Si el 5 % de cuadernos malos es demasiado para el programa, este plan no sirve: lo deja pasar más de la mitad de las veces.

**Para qué se usa.** Cuando revisar destruye el producto, como probar un fósforo, o cuando revisar todo cuesta o demora mucho. Se hizo popular con las municiones de la Segunda Guerra Mundial.

**Vale también para papeles.** Un lote puede ser de expedientes, encuestas digitadas o recibos.

## Problemas
### Lote que pasa sin defectos
Se revisan 20 unidades y el lote pasa solo si no hay ninguna mala. El lote tiene 5 % de malas. ¿Con qué probabilidad pasa, en porcentaje?
:::respuesta 35.8 0.2
Correcto.
:::
:::si 95
Esa es la probabilidad de que una sola unidad esté bien. Son veinte.
:::
:::si 64.2
Esa es la de rechazarlo.
:::
:::pista
$0.95^{20}$.
:::
:::solución
$$0.95^{20}=35.8\,\%$$
:::
### Tolerar uno
El mismo caso: 20 unidades y 5 % de malas. Ahora el lote pasa con una mala o ninguna. ¿Con qué probabilidad pasa, en porcentaje?
:::respuesta 73.6 0.2
Correcto. Tolerar uno duplica la probabilidad de pasar.
:::
:::si 37.7
Esa es la de encontrar justo una. Falta sumar la de ninguna.
:::
:::si 35.8
Esa es la de no encontrar ninguna. Falta la de encontrar una.
:::
:::pista
$0.95^{20}+20\cdot0.05\cdot0.95^{19}$.
:::
:::solución
$$35.8+37.7=73.6\,\%$$
La suma se hace con todos los decimales.
:::
### Defectos esperados
Un lote tiene 4 % de unidades malas y se revisan 50. ¿Cuántas malas se espera encontrar?
:::respuesta 2
Correcto. Un plan que tolera dos lo dejaría pasar con frecuencia.
:::
:::si 4
Ese es el porcentaje en el lote.
:::
:::si 12.5
Dividiste 50 entre 4. Se saca el 4 % de 50.
:::
:::pista
$50\cdot0.04$.
:::
:::solución
$$50\cdot0.04=2$$
:::
### Las cajas de adelante
Un proveedor entrega 200 cajas de mochilas. La persona del almacén revisa 30 mochilas de las cinco cajas más cercanas a la puerta, y no halla defectos. ¿Se acepta el lote?
:::opciones
- No todavía: hay que sacar las 30 al azar de las 200 cajas :: Correcto. Si los defectos vienen juntos en unas cajas, así no se ven. Y el proveedor sabe cuáles se abren primero.
- Sí, porque son 30 sin defectos :: El cálculo supone que cualquier mochila podía salir. Las de 195 cajas no podían.
- Sí, si se revisan otras 30 de las mismas cajas :: Se conocerían mejor cinco cajas, y nada de las demás.
:::
:::pista
¿Qué mochilas podían salir en la muestra?
:::
:::solución
La primera. Se numeran las cajas, se sortean 30 y se saca una mochila al azar de cada una.
:::

## Cuándo no vale
- **Para estimar la calidad.** El plan decide si se acepta. Para saber el porcentaje se necesita un intervalo.
- **Lotes chicos.** Si se revisa más de una décima parte, se usa la [[hipergeometrica|hipergeométrica]].
- **Lotes mezclados.** Si juntan dos fábricas o dos días, se separan y se revisa cada uno.
- **Mejorar el producto.** Rechazar lotes no arregla la fábrica. Eso se vigila con un [[grafico-control|gráfico de control]].

## En R
```r
aceptar <- function(p, n, c) pbinom(c, n, p)
round(100 * aceptar(c(0.01, 0.02, 0.05, 0.10, 0.20), 30, 1), 1)      # 96.4 87.9 55.4 18.4 1.1
round(100 * c(aceptar(0.05, 20, 0), aceptar(0.05, 20, 1)), 1)        # 35.8 73.6
curve(aceptar(x, 30, 1), 0, 0.25, xlab = "Parte con defecto", ylab = "Probabilidad de aceptar")
```

## Para el informe
:::anota
"De cada lote se revisaron {1:30 cuadernos elegidos al azar} y {2:se aceptó con un defecto o ninguno}. {3:Ese plan rechaza 82 de cada 100 lotes con 10 % de defectos}."
1 arriba | cuántos y cómo se eligieron
2 abajo | la regla, fijada antes
3 abajo | qué tan exigente es
:::

## Dónde leerlo
- <a href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc21.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST, muestreo de aceptación</a>, abierto. Qué es, de dónde viene y qué no hace.
- <a href="https://www.itl.nist.gov/div898/handbook/pmc/section2/pmc243.htm" target="_blank" rel="noreferrer">Manual del NIST, la curva de un plan</a>, abierto. El plan de 52 unidades y 3 defectos, calculado punto por punto.

## Explícalo sin mirar
1. Qué dos números definen un plan.
1. Qué dice la curva.
1. Por qué un lote peor pasa menos veces.
1. Qué no se puede concluir de un lote que pasó.
:::modelo Por qué un lote peor pasa menos veces.
A cada unidad de la muestra se le da un número al azar, y es mala si cae por debajo de la parte con defecto.
- Si esa parte sube, las malas siguen siendo malas y se agregan otras.
- Con los mismos números, el lote peor nunca tiene menos defectos.
- Así que, cuando el peor pasa, el mejor también habría pasado.
falta | Decir que se comparan los dos lotes con los mismos números: ahí está el truco.
:::
