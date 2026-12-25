---
en: mean and median
simbolos: ["Me", "x̃", "ȳ"]
alias: [medidas de tendencia central, mediana, media aritmética, moda, valor central, media recortada, trimmed mean, median, average, promedio y mediana]
preguntas: ["¿Informo la media o la mediana?", "¿Por qué el ingreso promedio es más alto que el de la mayoría?"]
respuesta: "La media reparte el total por igual y la mediana deja la mitad de los datos a cada lado. Un valor extremo mueve mucho la primera y poco la segunda."
formula: |
  $$\n{1}{\bar y}=\n{2}{\frac1n\sum_{i=1}^{n}y_i}\qquad \n{3}{\text{Me}}=\n{4}{y_{\left(\frac{n+1}2\right)}}$$
  1 arriba | la media
  2 abajo | todo sumado y repartido por igual
  3 arriba | la mediana
  4 abajo | el dato del medio, después de ordenarlos
  lee | la media es la suma entre cuántos son. La mediana es el dato que queda en el medio al ordenarlos.
figura: centro
apuesta:
  p: "Siete trabajadores ganan 9, 10, 11, 12, 13, 15 y 70 cientos de soles. ¿Cuántos ganan menos que la media?"
  o: [Seis, Tres, Cuatro]
  x: "La media es 20 y solo el que gana 70 la supera. La mediana es 12 y deja tres a cada lado."
confunde:
  - [error-estandar, "**\"La media es el valor de la persona típica.\"** Es falso si la distribución es asimétrica. Con ingresos, la mayoría está por debajo de la media. La otra ficha mide cuánto cambia una media de una muestra a otra."]
  - [cuantiles, "La mediana es el cuantil 0.5. Esa ficha trata los demás."]
---
## Notación
Los paréntesis en el subíndice avisan que los datos están ordenados:
:::anota
$$\n{1}{y_3}=6\qquad\n{2}{y_{(3)}}=6$$
1 arriba | la tercera casa de la lista
2 abajo | la tercera al ordenar de menor a mayor
:::

En las cuatro casas coinciden porque la lista ya está ordenada: 2, 4, 6 y 8.
- $y_{(k)}$ | **El dato que ocupa el lugar $k$** al ordenar de menor a mayor. | $2,4,6,8$
- $\text{Me}$ | **La mediana.** Con un número par de datos, el promedio de los dos del medio. | $\tfrac{4+6}2=5$
- $c$ | **Un número con el que se quiere resumir la lista.** Se busca el mejor. |
- $\lvert y_i-c\rvert$ | **La distancia de un dato a $c$,** sin signo. | con $c=5$: $3,1,1,3$
- $\mu$ | **La media de la lista,** como centro de una distribución. | $5$
- $D$ | **La distancia de un dato a la media,** sin signo. Solo aparece en el paso 3. | $3,1,1,3$

### Símbolos de fichas anteriores
- $\bar y,\;n$ | **La media** y cuántos datos hay. | $5$ y $4$
- $\sigma$ | **La desviación estándar que divide entre el total de datos.** | $\sqrt5=2.24$
- $E$ | **La esperanza:** aquí, el promedio de toda la lista. |

## Definición y supuestos
Las dos responden "¿con qué número resumo esta lista?" y se diferencian en cómo cuentan el error de resumir:
:::anota
$$\n{1}{\sum(y_i-c)^2}\qquad\n{2}{\sum\lvert y_i-c\rvert}$$
1 arriba | un error de 10 cuesta 100
2 abajo | un error de 10 cuesta 10
:::

La media es el $c$ que hace mínima la primera suma. La mediana, el que hace mínima la segunda. Por eso la media se acerca a un valor extremo: dejarlo lejos cuesta muy caro.

Hace falta que los datos se puedan restar. La mediana necesita menos: le basta con que se puedan ordenar.
:::nota Media recortada
Es un punto intermedio. Se quita la misma parte de datos en cada extremo y se promedia el resto. Con 9, 10, 11, 12, 13, 15 y 70, quitar uno por lado da 12.2.
:::

## Teorema
### a. Lo que minimiza la media
:::anota
$$\sum(y_i-\n{1}{c})^2\ \text{es mínima en}\ c=\n{2}{\bar y}$$
1 arriba | el resumen que se prueba
2 abajo | el mejor, si el error se eleva al cuadrado
:::
### b. Lo que minimiza la mediana
:::anota
$$\sum\lvert y_i-\n{1}{c}\rvert\ \text{es mínima en}\ c=\n{2}{\text{Me}}$$
1 arriba | el resumen que se prueba
2 abajo | el mejor, si el error se cuenta tal cual
:::
### c. Distancia máxima entre las dos
:::anota
$$\n{1}{\lvert\mu-\text{Me}\rvert}\le\n{2}{\sigma}$$
1 arriba | lo que se separan la media y la mediana
2 abajo | nunca más de una desviación estándar
:::

## Demostración
**El plan.** Para (a) se escribe cada distancia pasando por la media y el cuadrado se separa solo. Para (b) no hay cuadrado que abrir: se mueve $c$ un poco y se cuenta a cuántos datos se acerca y de cuántos se aleja. (c) junta las dos anteriores con una desigualdad que ya salió en la ficha de la varianza.

### 1. La media y los cuadrados
Suma y resta $\bar y$ dentro del paréntesis:
:::anota
$$\begin{aligned}\sum(y_i-c)^2&=\sum(y_i-\bar y)^2\\[4pt]&\quad+2(\bar y-c)\n{1}{\sum(y_i-\bar y)}\\[16pt]&\quad+\n{2}{n(\bar y-c)^2}\end{aligned}$$
1 derecha | cero: las distancias a la media se cancelan
2 derecha | nunca es negativo, y vale cero si $c=\bar y$
:::

**Queda probado (a).**
:::casas
Con $c=5$ la suma es $9+1+1+9=20$. Con $c=6$ es $16+4+0+4=24$, que es $20+4\cdot1^2$.
:::
### 2. La mediana y las distancias
Pon $c$ entre dos datos y muévelo un paso $h$ hacia la derecha, sin pasar por encima de ninguno:
:::anota
$$\text{cambio}=\n{1}{h\cdot(\text{a la izquierda})}-\n{2}{h\cdot(\text{a la derecha})}$$
1 arriba | te alejas $h$ de cada uno de estos
2 abajo | te acercas $h$ a cada uno de estos
:::

Mientras haya más datos a la derecha, moverse a la derecha baja la suma. Cuando hay más a la izquierda, la sube. Deja de bajar cuando hay la misma cantidad a los dos lados, y ese lugar es la mediana. **Queda probado (b).**

Los valores no entran en la cuenta, solo cuántos hay a cada lado. Por eso cambiar el dato mayor no mueve la mediana.
:::casas
Con $c$ entre 4 y 6 hay dos casas a cada lado. Cualquier punto de ese tramo da la misma suma, 8.
:::
### 3. La distancia entre las dos
Llama $D=\lvert X-\mu\rvert$, con $X$ un dato sacado al azar de la lista:
:::anota
$$\begin{aligned}\lvert\mu-\text{Me}\rvert&=\lvert E(X-\text{Me})\rvert\\[16pt]&\le\n{1}{E\lvert X-\text{Me}\rvert}\\[16pt]&\le\n{2}{E(D)}\\[16pt]&\le\n{3}{\sqrt{E(D^2)}}=\sigma\end{aligned}$$
1 derecha | sin signo, nada se cancela: sale igual o más
2 derecha | por (b): desde la mediana es lo mínimo
3 derecha | $E(D^2)$ nunca es menor que $E(D)^2$
:::

**Queda probado (c).**
:::usa varianzas a
Una varianza nunca es negativa, así que $E(D^2)\ge E(D)^2$.
:::
:::cuenta Los siete sueldos
La media es 20, la mediana 12 y $\sigma=20.5$. Se separan 8, menos que 20.5.
:::

## Un ejemplo resuelto
Siete trabajadores ganan 9, 10, 11, 12, 13, 15 y 70 cientos de soles.
:::anota
$$\bar y=\frac{\n{1}{140}}{7}=20\qquad\text{Me}=y_{(4)}=\n{2}{12}$$
1 arriba | la suma de los siete
2 abajo | tres ganan menos y tres ganan más
:::

Si el sueldo de 70 estaba mal escrito y era 17, la media baja a $87/7=12.4$. La mediana sigue en 12.

¿Cuál se informa? Depende de para qué:

| Pregunta | Medida | Por qué |
|:--|:--|:--|
| ¿Cuánto gana alguien del medio? | mediana, 12 | la mitad gana menos y la mitad más |
| ¿Cuánto cuesta la planilla? | media, 20 | por siete personas da el total, 140 |

Con ingresos y gastos conviene informar las dos. La distancia entre ellas ya dice que hay valores muy altos.

:::repite
- Personas | 7 | 5 | 5 | 7
- Suma de los sueldos | 140 | 60 | 90 | 98
- Sueldo mal escrito | 70 | 24 | 38 | 38
- Sueldo corregido | 17 | 14 | 18 | 24
- Media :: la suma entre las personas | 20 | 12 | [18] | [14]
- Suma corregida :: sin el mal escrito y con el corregido | 87 | 50 | [70] | [84]
- Media corregida :: la suma corregida entre las personas | 12.4 | [10] | [14] | [12]
si Media corregida | 11.7 | 9 | 13 | 10 | Esa quita a la persona. Sigue en el grupo, con su sueldo corregido.
:::

## Problemas
### Media corregida
Siete ingresos tienen media 20 cientos de soles. Uno estaba escrito como 70 y era 7. ¿Cuál es la media corregida?
:::respuesta 11
Correcto.
:::
:::si 11.67
Quitaste a la persona. Sigue siendo una de las siete, con su ingreso corregido.
:::
:::pista
Vuelve al total: $7\cdot20$.
:::
:::solución
El total era 140. Corregido es $140-70+7=77$, y $77/7=11$.
:::
### Medida para un presupuesto
Un programa pagará los pasajes de 5000 participantes. Un piloto de 200 dio una mediana de 8 soles y una media de 13. ¿Con cuál se calcula el presupuesto?
:::opciones
- Con la media: 65 000 soles :: Correcto. La media es la única que, multiplicada por cuántos son, da el total.
- Con la mediana, porque no la mueven los extremos: 40 000 soles :: Los pasajes caros también se pagan. Faltaría dinero.
- Con el promedio de las dos: 52 500 soles :: Ese número no estima ningún total.
:::
:::pista
¿Cuál de las dos sale de un total?
:::
:::solución
$\bar y=\text{total}/n$, así que $n\cdot\bar y$ es el total. Con 5000 personas, $5000\cdot13=65\,000$ soles. La mediana describe a quien está en el medio y no sirve para sumar.
:::
### Mediana de dos zonas
El ingreso mediano es 1500 en la zona urbana y 900 en la rural. En la región, dos tercios de los hogares son urbanos. ¿Cuál es la mediana de la región?
:::opciones
- No se puede saber con esos datos :: Correcto. Hace falta la distribución completa de cada zona.
- 1300, el promedio con pesos :: Ese cálculo vale para medias. Las medianas no se combinan así.
- 1200, el promedio simple :: Tampoco. Lo único seguro es que está entre 900 y 1500.
:::
:::pista
La mediana solo dice cuántos hay a cada lado, no a qué distancia.
:::
:::solución
Con 900 y 1500 se sabe que la mediana de la región queda entre los dos. El lugar exacto depende de cuántos hogares de cada zona hay en ese tramo. Una media sí se puede reconstruir con [[promedio-grupo|las medias de los grupos y sus pesos]].
:::
### Suma de distancias
Con los datos 2, 4, 6 y 8, calcula $\sum\lvert y_i-c\rvert$ para $c=4.5$.
:::respuesta 8
Correcto. Da lo mismo en cualquier punto entre 4 y 6.
:::
:::si 21
Elevaste las distancias al cuadrado. Aquí solo se les quita el signo.
:::
:::si 2
Sumaste las distancias con su signo y se cancelaron.
:::
:::pista
Las distancias son 2.5, 0.5, 1.5 y 3.5.
:::
:::solución
$2.5+0.5+1.5+3.5=8$. Hay dos datos a cada lado, así que moverse acerca a dos y aleja de dos.
:::
### Mediana más baja posible
Un cuadro publica ingreso medio de 1800 soles y desviación estándar de 900. No da la mediana. ¿Cuál es el menor valor que puede tener?
:::respuesta 900
Correcto.
:::
:::si 0
Hay una cota mejor: la media y la mediana no se separan más de una desviación estándar.
:::
:::pista
Usa el resultado (c).
:::
:::solución
Por (c), $\lvert1800-\text{Me}\rvert\le900$. La mediana está entre 900 y 2700. Es una cota para cualquier distribución. En la mayoría de casos reales, la distancia es bastante menor.
:::

## Cuándo no vale
- **La mediana cambia a saltos con datos repetidos.** En una escala de 1 a 5, dos grupos con distribuciones muy distintas pueden tener la misma mediana, 4. Ahí informa porcentajes.
- **Con dos grupos muy separados, ninguna describe a alguien.** Si la mitad gana 10 y la otra mitad 50, la media de 30 cae donde no hay nadie. Mira la [[forma-datos|forma]].
- **En una encuesta con pesos,** las dos llevan pesos. El error estándar de la mediana sale con [[replicas|réplicas]] u otro método propio, no con $s/\sqrt n$.
- **Hay errores que no se pudieron corregir.** Cuántos resiste cada medida está en [[quiebre-estimador]].

## En R
```r
y <- c(9, 10, 11, 12, 13, 15, 70)
mean(y)                  # 20
median(y)                # 12
mean(y, trim = 1/7)      # 12.2, sin el menor ni el mayor
weighted.mean(c(1500, 900), c(2, 1))   # 1300, solo vale para medias
```

## Para el informe
:::anota
"El ingreso {1:mediano} es de 1200 soles y el {2:medio}, de 2000 (n = 7)."
1 arriba | la mitad gana menos que esto
2 abajo | lo suben unos pocos ingresos altos
:::

Nunca escribas "promedio" cuando es una mediana.

## Dónde leerlo
<a href="https://itl.nist.gov/div898/handbook/eda/section3/eda351.htm" target="_blank" rel="noreferrer">Manual de estadística del NIST</a>, sección 1.3.5.1, en inglés: qué medida conviene según la forma de los datos. <a href="https://openintro-ims.netlify.app/explore-numerical" target="_blank" rel="noreferrer">Introduction to Modern Statistics</a>, capítulo 5, en inglés, para las medidas robustas.

## Explícalo sin mirar
1. Por qué un valor extremo mueve la media y no la mediana.
1. Qué error hace mínimo cada una.
1. Por qué un total se calcula con la media.
1. Por qué no se pueden promediar dos medianas.
:::modelo Por qué un valor extremo mueve la media y no la mediana.
La media sale de la suma, y un valor extremo entra en ella con todo su tamaño. La mediana solo mira cuántos datos quedan a cada lado. Si el sueldo más alto pasa de 70 a 700, sigue siendo uno solo y sigue estando a la derecha.
- La media usa el tamaño de cada dato.
- La mediana usa solo el orden.
- Cambiar el mayor no cambia el orden.
falta | Decir que por eso la mediana es siempre mejor. Para un total o un presupuesto hace falta la media.
:::
