---
en: calibration, raking, poststratification
simbolos: ["w", "λ"]
alias: [calibrar, raking, rake, posestratificación, postestratificación, iterative proportional fitting, ajuste a totales conocidos, estimador de regresión, GREG, poststratification, ajustar al censo, factores de expansión calibrados, weighting, muestra desbalanceada]
preguntas: ["¿Cómo hago que mi muestra coincida con el censo?", "¿Qué diferencia hay entre raking y posestratificación?", "¿Con qué variables conviene calibrar?"]
respuesta: "Cambia los pesos lo menos posible hasta que la muestra reproduzca totales que ya conoces, como mujeres, jóvenes o matrícula."
formula: |
  $$\n{1}{\sum_{i\in\mathcal S}}\n{2}{w_i}\n{3}{x_i}=\n{4}{X},\quad w\text{ cerca de }d$$
  1 abajo | suma a todos los encuestados
  2 arriba | el peso nuevo de cada uno
  3 abajo | un 1 si es mujer, un 0 si no
  4 arriba | cuántas mujeres dice el censo que hay
  lee | los pesos suman lo que ya sabes de la población, y cambian lo menos posible.
figura: calibracion
calculadora: calibracion
apuesta:
  p: "Calibraste por sexo y edad, y la muestra ya coincide exactamente con el censo. ¿Quedó corregido lo que preguntas?"
  o: ["Solo la parte que se explica por sexo y edad", "Sí, por completo", "No, calibrar no cambia ningún resultado"]
  x: "Lo que sexo y edad no explican sigue igual que antes. Si quienes desconfían contestan menos, a igual sexo y edad, el sesgo se queda."
confunde:
  - [estratos, "**\"Si la muestra ya coincide con el censo, no queda sesgo.\"** Es falso. Solo se corrige lo que explican las variables que usaste, como sexo y edad. Los estratos se fijan antes de sortear. Posestratificar ajusta después, cuando el azar ya decidió cuántos salieron de cada grupo."]
  - [cubo, "El cubo consigue que los totales coincidan al sortear. Calibrar los iguala al final."]
---
## Notación
Cien encuestados de una población de 900. Son 60 mujeres y 30 jóvenes.
- $d_i$ | **El peso del diseño,** antes de ajustar. | $9$
- $w_i$ | **El peso calibrado.** | $6$ a $15$
- $x_i$ | **Lo que conoces de cada persona:** un 1, si es mujer, si es joven. | $(1,\,1,\,0)$
- $X$ | **Los totales verdaderos** de esas variables. | $900,\,480,\,390$
- $\lambda$ | **Los multiplicadores,** uno por cada total. | $0,\,-\tfrac13,\,\tfrac23$
- $\lambda'x_i$ | **La suma de cada multiplicador por su variable.** | $-\tfrac13$, una mujer mayor
- $e_i$ | **Lo que $x$ no explica de $y$** en la persona $i$. |
- $D(w)$ | **La distancia entre los pesos nuevos y los del diseño.** | $100$
- $v_i$ | **Otros pesos que también cumplen los totales.** Solo aparecen en la demostración. |
- $\beta$ | **Cuánto suma a $y$ cada variable de $x$.** Se lee "beta". |
- $N_h,\;\widehat N_h$ | **El total real del grupo $h$** y el que estima la muestra sin ajustar. | mujeres: $480$ y $540$

### Símbolos de fichas anteriores
- $\mathcal S,\;y_i$ | **La muestra** y la respuesta de la persona $i$. |

Así se arma el peso de una mujer mayor:
:::anota
$$w_i=\n{1}{9}\cdot\bigl(1+\n{2}{0\cdot1}+\n{3}{\bigl(-\tfrac13\bigr)\cdot1}+\n{4}{\tfrac23\cdot0}\bigr)=6$$
1 abajo | su peso de diseño
2 arriba | el multiplicador de todos: nada
3 abajo | por ser mujer, un tercio menos
4 arriba | no es joven: no cambia
:::

## Definición y supuestos
**Calibrar** es buscar los pesos que cumplen
:::anota
$$\n{1}{\sum_{i\in\mathcal S}w_ix_i}=\n{2}{X}$$
1 abajo | lo que dice tu muestra, ya con pesos
2 arriba | lo que dice el censo
:::
y que están lo más cerca posible de los del diseño. El método **lineal** mide la distancia con
:::anota
$$D(w)=\sum_{i\in\mathcal S}\frac{\n{1}{(w_i-d_i)^2}}{\n{2}{d_i}}$$
1 arriba | cuánto cambiaste cada peso, al cuadrado
2 abajo | cambiar 3 importa menos si el peso ya era grande
lee | una sola cifra que dice cuánto cambiaste los pesos en total.
:::

El **raking** mide la distancia de otra manera y da pesos siempre positivos. Se calcula ajustando un total, después otro, y repitiendo. La **posestratificación** usa un solo juego de grupos que no se cruzan.

Se supone que los totales $X$ son correctos y miden lo mismo que tu pregunta, y que las ecuaciones tienen solución.

## Teorema
### a. Pesos más cercanos a los del diseño
Si unos pesos de esta forma cumplen los totales, son los que tienen menor $D$, y son los únicos:
:::anota
$$w_i=\n{1}{d_i}(1+\n{2}{\lambda'x_i})$$
1 abajo | el peso de antes
2 arriba | sus correcciones, sumadas
:::
### b. Posestratificación
:::anota
$$w_i=d_i\cdot\frac{\n{1}{N_h}}{\n{2}{\widehat N_h}}$$
1 arriba | cuántos hay en realidad en el grupo
2 abajo | cuántos dice tu muestra que hay
:::
$\widehat N_h$ es la suma de los $d_i$ del grupo.
### c. Error que queda
Si escribes $y_i=\beta'x_i+e_i$, con cualquier $\beta$,
:::anota
$$\n{1}{\sum_{\mathcal S}w_iy_i-\sum_{\mathcal U}y_i}=\n{2}{\sum_{\mathcal S}w_ie_i-\sum_{\mathcal U}e_i}$$
1 arriba | tu error con lo que preguntas
2 abajo | es solo el error de los residuos
:::

## Demostración
**El plan.** Muchos juegos de pesos cumplen los totales, y hay que probar cuál se aleja menos de los del diseño. Se toma otro cualquiera y se compara con el candidato. Al abrir el cuadrado, el cruce vale cero porque los dos cumplen los mismos totales, y lo que sobra nunca es negativo. (b) y (c) usan la forma de esos pesos.

### 1. Comparación con otros pesos
Sean $v_i$ otros pesos que también cumplen los totales. Escribe $v_i-d_i=(v_i-w_i)+(w_i-d_i)$, eleva al cuadrado, divide entre $d_i$ y suma:
:::anota
$$D(v)=\n{1}{D(w)}+\n{2}{\sum\frac{(v_i-w_i)^2}{d_i}}+\n{3}{2\sum\frac{(v_i-w_i)(w_i-d_i)}{d_i}}$$
1 abajo | lo que cambiaron los nuestros
2 arriba | cuánto se apartan los otros de los nuestros
3 abajo | el cruce: en el paso 2 se ve que es cero
:::
:::cuenta Otros pesos que también cumplen
Los calibrados son 6, 12, 9 y 15 para mujeres mayores, mujeres jóvenes, hombres mayores y hombres jóvenes: $D(w)=100$. Con 9, 6, 5 y 27 los totales también salen, pero $D(v)=433$.
:::
### 2. Término cruzado
Como $w_i-d_i=d_i\lambda'x_i$, los $d_i$ se cancelan:
:::anota
$$\sum(v_i-w_i)\,\lambda'x_i=\lambda'\Bigl(\n{1}{\sum v_ix_i}-\n{2}{\sum w_ix_i}\Bigr)=0$$
1 arriba | los otros pesos también dan $X$
2 abajo | y los nuestros: $X-X$
:::
:::cuenta Con esos dos juegos
Suman $-40$ las mujeres mayores, $-40$ las jóvenes, $80$ los hombres jóvenes y $0$ los mayores. El total es cero.
:::
:::nota Relación con otras demostraciones
Un cuadrado se parte en dos y el cruce desaparece. Pasó con entre y dentro, y volverá en la proyección.
:::
### 3. Distancia mínima
:::anota
$$D(v)=D(w)+\n{1}{\sum\frac{(v_i-w_i)^2}{d_i}}$$
1 arriba | nunca es negativo, y es cero solo si $v=w$
:::
Cualquier otro juego de pesos queda más lejos. **Queda probado (a).**
:::cuenta Con esos dos juegos
$433=100+333$.
:::
### 4. Factor de cada grupo
Cada persona está en un solo grupo, así que recibe una sola corrección, $\lambda_h$. El total pide:
:::anota
$$\n{1}{(1+\lambda_h)}\,\n{2}{\widehat N_h}=N_h$$
1 arriba | el mismo factor para todo el grupo
2 abajo | lo que sumaban sus pesos
:::
Despeja el factor. **Queda probado (b).**
:::usa estratos a
Dentro de cada grupo el promedio no cambia. Cambia cuánto pesa cada grupo.
:::
:::cuenta Solo por sexo
Las 60 mujeres suman $60\cdot9=540$ y son 480. El factor es $480/540=0.89$ y su peso baja de 9 a 8.
:::
### 5. Parte explicada por $x$
:::anota
$$\sum_{\mathcal S}w_iy_i=\n{1}{\beta'\sum_{\mathcal S}w_ix_i}+\n{2}{\sum_{\mathcal S}w_ie_i}$$
1 arriba | vale $\beta'X$, igual que en la población: se cancela
2 abajo | lo único que puede fallar
:::
**Queda probado (c).**
:::cuenta Un caso extremo
Si $y$ fuera exactamente una suma de efectos de sexo y edad, todos los $e_i$ serían cero y el total saldría sin error.
:::

## Un ejemplo resuelto
Con peso 9 para todos, la muestra representa 540 mujeres y 270 jóvenes. El censo dice 480 y 390, de 900.

| | Mayores | Jóvenes |
|---|---|---|
| Hombres encuestados | 30 | 10 |
| Mujeres encuestadas | 40 | 20 |

Llama $g$, $m$ y $j$ a lo que se suma al peso de todos, de las mujeres y de los jóvenes:
:::anota
$$\begin{aligned}\n{1}{100g+60m+30j}&=0\\[16pt]\n{2}{60g+60m+20j}&=-60\\[16pt]\n{3}{30g+20m+30j}&=120\end{aligned}$$
1 derecha | todos: ya sumaban 900, no cambia
2 derecha | las 60 mujeres: de 540 a 480
3 derecha | los 30 jóvenes: de 270 a 390
:::
La solución es $g=0$, $m=-3$, $j=6$. Los pesos quedan en 9 para hombres mayores, 15 para hombres jóvenes, 6 para mujeres mayores y 12 para mujeres jóvenes. Las mujeres ya suman 480:
:::anota
$$\n{1}{40\cdot6}+20\cdot\n{2}{12}=480$$
1 arriba | las mayores bajan de 9 a 6
2 abajo | las jóvenes: 9, menos 3 y más 6
:::
Los jóvenes también: $10\cdot15+20\cdot12=390$.

Con raking salen 8.67, 15.98, 6.25 y 11.51. Llega a los mismos totales con otra medida de distancia.

:::nota Efecto en la precisión
Los pesos eran iguales y ya no lo son. Los cien casos equivalen ahora a 90, si el peso no tiene relación con lo que mides.
:::

## Problemas
### Peso posestratificado
Con peso 20 para todos, tu muestra representa 1200 hombres. El padrón dice 1500. ¿Cuál es el peso nuevo de cada hombre?
:::respuesta 25
Correcto.
:::
:::si 16
Al revés: la muestra tenía pocos hombres, así que cada uno debe pesar más.
:::
:::pista
La muestra representa menos hombres de los que hay. ¿El peso debe subir o bajar, y en qué proporción?
:::
:::pista
$20\cdot\dfrac{1500}{1200}$.
:::
:::solución
:::anota
$$20\cdot\frac{\n{1}{1500}}{\n{2}{1200}}=25$$
1 arriba | los hombres que hay
2 abajo | los que representa tu muestra: faltan
:::
:::
### Primer paso de raking
Cien casos con peso 10: mujeres 40 en la sede A y 20 en la B; hombres 30 y 10. La población tiene 500 mujeres y 500 hombres. Después de ajustar el sexo, ¿cuánto suman los pesos de la sede A? La población tiene ahí 600.
:::respuesta 708.3 0.5
Correcto. Ahora hay que bajar la sede A, y con eso el sexo deja de coincidir otra vez.
:::
:::si 700
Ese es el total antes de ajustar.
:::
:::pista
Las mujeres se multiplican por $\tfrac{500}{600}$ y los hombres por $\tfrac{500}{400}$.
:::
:::solución
:::anota
$$400\cdot\n{1}{\frac56}+300\cdot\n{2}{\frac54}=333.3+375=708.3$$
1 arriba | mujeres: había 600 y son 500
2 abajo | hombres: había 400 y son 500
:::
:::
### Variable para calibrar
Encuesta sobre consumo de frutas. Tienes totales confiables de tres variables. ¿Cuál ayuda más?
:::opciones
- Nivel de ingresos :: Correcto. Probablemente explica parte de lo que se come y también de quién contesta.
- Mes de nacimiento :: No explica casi nada, y cada variable adicional vuelve los pesos más desiguales.
- Número de cuestionario :: No es una característica de la población.
:::
:::pista
Por (c), el error que queda es el de lo que $x$ no explica.
:::
:::solución
La primera.
:::
### Calibración con un total equivocado
El padrón que usas dice 480 mujeres y en realidad son 450. Calibras. ¿Qué pasa con tu estimación del número de mujeres?
:::opciones
- Sale 480, sin error de muestreo y equivocada :: Correcto. Calibrar reproduce el total que le das.
- Sale cerca de 450, por los datos de la muestra :: Después de calibrar, la muestra ya no influye en esa variable.
- Sale el promedio de los dos :: No se promedian. La restricción es exacta.
:::
:::pista
¿Qué ecuación deben cumplir los pesos?
:::
:::solución
La primera. Por eso importa de qué año y de qué población son los totales.
:::
### Pesos negativos
Muestra que el método lineal puede dar pesos negativos y que la posestratificación nunca.
:::pista
Mira $1+\lambda'x_i$ cuando hay varias variables.
:::
:::solución
En el método lineal las correcciones se suman, y dos hacia abajo pueden caer en la misma persona:
:::anota
$$1+\n{1}{(-0.6)}+\n{2}{(-0.7)}=\n{3}{-0.3}$$
1 arriba | por su sexo
2 abajo | por su edad
3 arriba | se quitó más de lo que había
:::
En posestratificación el factor es $N_h/\widehat N_h$, cociente de dos números positivos. El raking multiplica factores positivos, así que tampoco da negativos.
:::

## Cuándo no vale
- **No corrige lo que las variables no explican.** Lee otra vez la apuesta.
- **Con muchas variables y pocos casos** algunos pesos salen enormes. Se juntan categorías o se [[recorte|recortan]].
- **La pregunta tiene que coincidir.** Si el censo cuenta "personas de 18 a más" y tú preguntaste a jefes de hogar, el total no sirve.
- **El error estándar se calcula con los residuos.** Aquí se enuncia. En la práctica se declara la calibración y el programa lo hace.

## En R
```r
library(survey)
base <- data.frame(mujer = rep(c(0, 0, 1, 1), c(30, 10, 40, 20)),
                   joven = rep(c(0, 1, 0, 1), c(30, 10, 40, 20)))
d <- svydesign(ids = ~1, weights = ~rep(9, 100), data = base)
cal <- calibrate(d, ~mujer + joven,
                 c(`(Intercept)` = 900, mujer = 480, joven = 390))
unique(weights(cal))                      # 9 15 6 12
rk <- calibrate(d, ~mujer + joven, calfun = "raking",
                c(`(Intercept)` = 900, mujer = 480, joven = 390))
unique(round(weights(rk), 2))             # 8.67 15.98 6.25 11.51
```

## Para el informe
:::anota
"Los pesos se calibraron {1:con raking} a los totales de {2:sexo, edad y región} del censo. El efecto de diseño por ponderación es {3:1.11}."
1 arriba | ajustar un total, después otro, y repetir
2 abajo | solo en esto la coincidencia es segura
3 arriba | cien casos equivalen a 90
:::

## Dónde leerlo
@lohr(8.6) trata posestratificación y raking. @lohr(4.2) presenta la regresión, que da el mismo resultado por otro camino, y @lohr(4.4), la posestratificación en su caso más simple.

## Explícalo sin mirar
1. Qué dos cosas se piden a la vez a los pesos calibrados.
1. Por qué ningún otro juego de pesos queda más cerca.
1. Qué parte de tu error se va y cuál se queda.
1. Una variable que pondrías y otra que no, en tu próxima encuesta.
:::modelo Qué parte del error se va y cuál se queda.
Se va la parte que explican las variables con las que se calibró, porque esos totales ya salen exactos. Se queda la parte que esas variables no explican. Si a igual sexo y edad contestan menos quienes desconfían, calibrar por sexo y edad no corrige la confianza.
- Los totales de las variables usadas salen exactos.
- El error que queda es el de los residuos.
- Sirve si la variable va con lo que se mide.
falta | Decir que la muestra ya es representativa porque coincide con el censo.
:::
