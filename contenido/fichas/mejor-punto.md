---
en: response surface methodology
simbolos: []
alias: [superficie de respuesta, metodología de superficie de respuesta, RSM, response surface, diseño central compuesto, Box-Behnken, encontrar el óptimo, mejor valor, dosis óptima]
preguntas: ["¿Cuál es el mejor monto de incentivo?", "¿Cómo encuentro el valor que da más, sin probarlos todos?"]
respuesta: "Se prueban al menos tres valores, se ajusta una curva y se busca su punto más alto. Con dos factores, la curva es una superficie."
formula: |
  $$x^*=-\frac{\n{1}{b_1}}{2\,\n{2}{b_2}}$$
  1 arriba | la pendiente en el centro
  2 abajo | cuánto se dobla la curva
  lee | el mejor valor de x es menos b uno entre dos veces b dos.
figura: mejor-punto
confunde:
  - [minimo, "Es la misma cuenta, con una función conocida. Aquí la curva se estima con datos y el punto más alto lleva su margen."]
  - [elasticidad-precio, "Busca el precio que más ingresos da con una curva de demanda. Esta forma sirve para cualquier resultado que sube y baja."]
---
## La idea
Se quiere saber qué incentivo conviene dar por responder una encuesta. Probar todos los montos sería caro. **Se prueban tres bien separados y se dibuja la curva más simple que pasa por ellos:** una parábola. Su punto más alto indica dónde mirar.

Con dos factores, como monto y número de llamadas, la curva es una colina. Se prueban las cuatro esquinas, los cuatro puntos sobre los ejes y el centro varias veces. Con eso alcanza para estimar la forma.

**El trabajo va por etapas:**

1. Descartar lo que no pesa, con pocos datos: [[fraccion]].
1. Ver si hay una curva: [[punto-central]].
1. Agregar puntos y buscar el mejor.
1. **Probar ese punto de verdad.** El resultado de la curva es una predicción.

Lo más útil suele ser la forma de la cima. Si es plana, varios valores dan casi lo mismo y se elige el más barato.

## Un ejemplo resuelto
Tres montos, con datos inventados. Para simplificar la cuenta, los montos se escriben como $-1$, 0 y 1:

| Monto | $x$ | Responden, % |
|:--|--:|--:|
| S/ 10 | $-1$ | 40 |
| S/ 20 | 0 | 54 |
| S/ 30 | 1 | 56 |

La parábola que pasa por los tres es $54+8x-6x^2$: 8 es la mitad de $56-40$, y $-6$ es el promedio de los extremos menos el centro.
:::anota
$$x^*=-\frac{8}{2\,(-6)}=0.67\;\Rightarrow\;\n{1}{20}+10\cdot0.67=\n{2}{26.7}$$
1 abajo | el centro, en soles
2 arriba | el mejor monto
:::

Con S/ 26.7 la curva predice 56.7 %. **Es menos de 3 puntos más que con S/ 20,** y cuesta la tercera parte más. Con S/ 24 predice 56.2 %.

## Problemas
### Punto más alto
Una curva ajustada es $30+6x-2x^2$, con $x$ en decenas de minutos. ¿En qué valor de $x$ está su punto más alto?
:::respuesta 1.5 0
Correcto. Son 15 minutos.
:::
:::si 3
Faltó el 2 de abajo.
:::
:::si 34.5
Esa es la altura en ese punto.
:::
:::pista
$-b_1/(2b_2)$.
:::
:::solución
$-6/(2\cdot(-2))=1.5$. Ahí la curva vale $30+9-4.5=34.5$.
:::
### De la escala a los soles
En una prueba, $x=-1$ son S/ 50, $x=0$ son S/ 80 y $x=1$ son S/ 110. El mejor punto sale en $x=0.4$. ¿Cuántos soles son?
:::respuesta 92 0 soles
Correcto.
:::
:::si 84
Cada unidad de $x$ son 30 soles, no 10.
:::
:::si 32
Eso es el 40 % de 80. La escala parte del centro.
:::
:::pista
$80+30\cdot0.4$.
:::
:::solución
$80+12=92$ soles.
:::
### Mejor punto fuera de lo probado
Se probaron montos de 10, 20 y 30. La curva pone el mejor punto en 55. ¿Qué se recomienda?
:::opciones
- Probar montos mayores antes de decidir :: Correcto. Los datos dicen que hasta 30 sigue subiendo. Lo que pasa después no se ha visto.
- Usar 55 :: Está muy lejos de lo probado. La curva inventa ahí.
- Usar 20, el centro :: Los datos muestran que 30 dio más.
:::
:::pista
¿Qué datos hay cerca de 55?
:::
:::solución
Un segundo experimento con 30, 45 y 60 lo aclara. Avanzar así, por pasos, es parte del método.
:::

## Cuándo no vale
- **Fuera del rango probado** la parábola no dice nada. Siempre termina bajando, porque es su forma.
- **Con tres puntos y tres coeficientes** la curva pasa exacta y no queda con qué medir el azar. Hay que repetir pruebas.
- **El mejor punto tiene su propio margen,** a menudo ancho. Con una cima plana puede ocupar casi todo el rango.
- **El más alto no siempre es el que conviene.** Si el costo sube con el monto, se maximiza el resultado menos el costo.
- **Con dos factores puede no haber cima.** La superficie puede ser una silla de montar: sube en una dirección y baja en otra.

## En R
```r
monto <- c(10, 20, 30); y <- c(40, 54, 56); x <- (monto - 20) / 10
b <- coef(lm(y ~ x + I(x^2)))           # 54 8 -6
xm <- -b[2] / (2 * b[3]); 20 + 10 * xm  # 26.7
sum(b * c(1, xm, xm^2))                 # 56.7
```

## Para el informe
"La respuesta crece hasta un incentivo cercano a S/ 27 y ahí se aplana. Entre S/ 24 y S/ 30 la diferencia estimada es menor de un punto."

## Dónde leerlo
El <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri336.htm" target="_blank" rel="noreferrer">manual del NIST</a> explica estos diseños, y <a href="https://www.itl.nist.gov/div898/handbook/pri/section3/pri3361.htm" target="_blank" rel="noreferrer">el central compuesto</a> con sus puntos sobre los ejes. En inglés.
