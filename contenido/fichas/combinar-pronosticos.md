---
en: forecast combination
simbolos: []
alias: [combinación de pronósticos, forecast combination, promediar pronósticos, promedio de modelos, sabiduría de las multitudes, wisdom of crowds, juntar modelos]
preguntas: ["Tengo tres pronósticos distintos. ¿Con cuál me quedo?", "¿Por qué el promedio de varios suele ganar?"]
respuesta: "Promediar varios pronósticos suele acertar más que elegir uno. Lo que se equivocan hacia lados distintos se compensa, y nunca queda peor que el peor de ellos."
formula: |
  $$\n{1}{25}=\n{2}{241.7}-\n{3}{216.7}$$
  1 abajo | error al cuadrado del promedio
  2 arriba | promedio de los errores al cuadrado
  3 abajo | cuánto difieren entre ellos
  lee | veinticinco es doscientos cuarenta y uno punto siete menos doscientos dieciséis punto siete.
figura: combinar-pronosticos
apuesta:
  p: "Tres métodos pronostican 90, 100 y 125 matrículas. Hubo 110. ¿Qué error tuvo el promedio de los tres?"
  o: ["5, menor que el de cualquiera de ellos", "15, el promedio de los errores", "20, el del peor"]
  x: "Dos se quedaron cortos y uno se pasó. Al promediar, una parte se compensa."
confunde:
  - [metaanalisis, "El metaanálisis junta estudios de un mismo efecto y da más peso a los precisos. Aquí se juntan pronósticos hechos con los mismos datos, y los pesos iguales suelen bastar."]
  - [bosque, "Es la misma idea dentro de un solo método: muchos árboles distintos, promediados."]
---
## Notación
Tres métodos pronostican cuántos alumnos se matricularán en un distrito. Son datos inventados.
- $f_i$ | **El pronóstico** del método $i$. | $90,\,100,\,125$
- $m$ | **Cuántos métodos hay.** | $3$
- $\bar f$ | **El promedio de los pronósticos.** | $105$
- $y$ | **Lo que ocurrió.** | $110$
- $D$ | **Cuánto difieren entre ellos:** el promedio de $(f_i-\bar f)^2$. | $216.7$

### Símbolos de fichas anteriores
- $\sigma^2$ | **La varianza de los errores** de un método. |
- $\rho$ | **La correlación** entre los errores de dos métodos. |

## Definición y supuestos
El error al cuadrado de un pronóstico es $(f_i-y)^2$. Para (a) y (b) no se supone nada: valen para cualquier grupo de pronósticos y cualquier resultado.

Para (c) se supone que:
1. Los dos métodos aciertan en promedio.
1. Se equivocan en la misma medida.

## Teorema
### a. Descomposición
:::anota
$$(\bar f-y)^2=\n{1}{\frac1m\sum(f_i-y)^2}-\n{2}{D}$$
1 abajo | el error de un método elegido al azar
2 arriba | cuánto difieren
:::
### b. El promedio no pierde
El error al cuadrado del promedio nunca pasa del error al cuadrado promedio.
### c. Cuánto gana
Con dos métodos, la varianza del error baja a
:::anota
$$\sigma^2\cdot\frac{1+\n{1}{\rho}}2$$
1 arriba | si se equivocan igual, no se gana nada
:::

## Demostración
**El plan.** Es la misma cuenta que separa el promedio de los cuadrados en el cuadrado del promedio y la varianza, aplicada a los errores.

### 1. Dos formas de medir desde un punto
Se escribe cada error pasando por el promedio: $f_i-y=(f_i-\bar f)+(\bar f-y)$. Se eleva al cuadrado y se promedia:
:::anota
$$\frac1m\sum(f_i-y)^2=D+(\bar f-y)^2+\n{1}{2(\bar f-y)\frac1m\sum(f_i-\bar f)}$$
1 abajo | las distancias al promedio suman cero
:::
El último término es cero. Se despeja $(\bar f-y)^2$. **Queda probado (a).**
:::usa varianzas
Las distancias a un promedio siempre suman cero.
:::
:::cuenta Los tres métodos
Errores al cuadrado: 400, 100 y 225. Promedian $241.7$. $D=(225+25+400)/3=216.7$. La resta es $25=(105-110)^2$.
:::
### 2. D no es negativo
$D$ es un promedio de cuadrados. Restarlo no puede aumentar nada. Es cero solo si todos pronostican lo mismo. **Queda probado (b).**
:::usa varianzas
Un promedio de cuadrados es cero o más.
:::
:::cuenta Una comprobación
$25\le241.7$.
:::
### 3. Dos errores relacionados
El error del promedio es $\frac12(e_1+e_2)$. Su varianza es
$$\tfrac14(\sigma^2+\sigma^2+2\rho\sigma^2)=\sigma^2\,\frac{1+\rho}2$$
**Queda probado (c).**
:::usa var-combinacion
La varianza de una suma es la suma de las varianzas más dos veces la covarianza.
:::
:::cuenta Errores con correlación de 0.5
$\sigma^2\cdot0.75$: la desviación baja 13 %.
:::

## Un ejemplo resuelto
Lo mismo durante tres años:

| Año | Método A | Método B | Promedio | Ocurrió |
|--:|--:|--:|--:|--:|
| 1 | 100 | 120 | 110 | 112 |
| 2 | 130 | 110 | 120 | 118 |
| 3 | 105 | 121 | 113 | 109 |

A se equivoca en 12, 12 y 4. B, en 8, 8 y 12. El promedio, en 2, 2 y 4.
:::anota
$$\n{1}{\frac{12+12+4}3}=9.3\qquad\n{2}{\frac{2+2+4}3}=2.7$$
1 abajo | error promedio de A
2 abajo | error promedio de los dos juntos
:::

**Ningún año hubo que saber cuál era el mejor.** Los dos se equivocan hacia lados contrarios, que es lo que más ayuda. Tres versiones del mismo método ayudan poco: fallan juntas.

## Problemas
### Error del promedio
Dos métodos pronostican 200 y 240 visitas. Hubo 210. ¿En cuánto se equivoca su promedio?
:::respuesta 10 0
Correcto. Igual que el mejor de los dos.
:::
:::si 20
Promediaste los errores, 10 y 30. Primero se promedian los pronósticos.
:::
:::pista
$(200+240)/2-210$.
:::
:::solución
El promedio es 220 y se pasa por 10. El primero falla por 10 y el segundo por 30.
:::
### Dos métodos parecidos
Dos métodos tienen errores con desviación de 10 y correlación de 0.5. ¿Cuál es la desviación del error de su promedio?
:::respuesta 8.66 0.02
Correcto.
:::
:::si 7.07
Esa sería con errores sin relación.
:::
:::si 7.5
Multiplicaste la desviación por 0.75. Eso va con la varianza.
:::
:::pista
$10\sqrt{(1+0.5)/2}$.
:::
:::solución
$10\cdot\sqrt{0.75}=8.66$.
:::
### Pesos a medida
Con seis meses de datos, un equipo calcula los pesos que habrían dado el menor error: 0.83 y 0.17. ¿Conviene usarlos el mes siguiente?
:::opciones
- Casi nunca: con seis meses, esos pesos siguen el azar :: Correcto. Los pesos iguales no se estiman, y por eso no traen error propio.
- Sí, porque ya mostraron el menor error :: Lo mostraron en los mismos meses con que se eligieron. Es [[sobreajuste]].
- Sí, y además se quita el método con menos peso :: Se pierde lo que compensaba al otro.
:::
:::pista
¿Con qué datos se eligieron los pesos?
:::
:::solución
En la práctica el promedio simple es difícil de superar. Los pesos a medida piden muchos datos y métodos de calidad muy distinta.
:::
### Nunca peor que el peor
Demuestra que el error del promedio, sin signo, no pasa del error más grande entre los métodos.
:::pista
El error del promedio es el promedio de los errores, con su signo.
:::
:::solución
$|\bar f-y|=\left|\frac1m\sum(f_i-y)\right|\le\frac1m\sum|f_i-y|$. Un promedio no puede pasar del mayor de sus números. Con 90, 100, 125 y 110: $5\le15\le20$.
:::

## Cuándo no vale
- **Puede ser peor que el mejor.** Solo que casi nunca se sabe de antemano cuál será.
- **Si todos comparten un error,** como un padrón atrasado, el promedio también lo tiene.
- **Con un método claramente malo,** se quita antes, por un motivo que no sea su último resultado.
- **Los márgenes no se promedian igual.** El intervalo de una combinación se calcula aparte.

## En R
```r
f <- c(90, 100, 125); y <- 110
c((mean(f) - y)^2, mean((f - y)^2), mean((f - mean(f))^2))    # 25.0 241.7 216.7
a <- c(100, 130, 105); b <- c(120, 110, 121); y <- c(112, 118, 109)
round(c(mean(abs(a - y)), mean(abs(b - y)), mean(abs((a + b) / 2 - y))), 1)   # 9.3 9.3 2.7
```

## Para el informe
"El pronóstico es el promedio simple de tres métodos distintos. En los tres años anteriores ese promedio falló por 2.7 matrículas, contra 9.3 de cada método por separado."

## Dónde leerlo
Un <a href="https://arxiv.org/pdf/2106.05653" target="_blank" rel="noreferrer">artículo sobre combinación de pronósticos</a> muestra que promediar varias versiones ajustadas gana en casi todos los plazos, y que el promedio simple no pierde contra pesos más elaborados. En inglés.

## Explícalo sin mirar
1. Por qué el promedio de tres pronósticos puede ganarle a los tres.
1. Qué clase de métodos conviene juntar.
1. Por qué los pesos iguales son difíciles de superar.
:::modelo Por qué el promedio de tres pronósticos puede ganarle a los tres.
Si unos se quedan cortos y otros se pasan, al promediar una parte de los errores se cancela. El error del promedio es el error típico menos cuánto difieren entre ellos. Mientras más distintos sean, más se resta.
- Hay errores hacia los dos lados.
- Al promediar se cancela una parte.
- Se gana más con métodos que difieren.
falta | Decir que el promedio siempre le gana al mejor.
:::
