---
en: arithmetic, geometric and harmonic means
simbolos: []
alias: [media geométrica, media armónica, media aritmética, promedio de velocidades, promedio de tasas, tasa promedio de crecimiento, geometric mean, harmonic mean]
preguntas: ["¿Cómo promedio crecimientos de varios años?", "¿Por qué el promedio de dos velocidades no es la velocidad promedio?"]
respuesta: "La aritmética es para lo que se suma, la geométrica para lo que se multiplica y la armónica para tasas con el mismo recorrido. Siempre van de mayor a menor."
formula: |
  $$\n{1}{\frac{2\cdot40\cdot60}{40+60}}=\n{2}{48}$$
  1 abajo | media armónica de 40 y 60
  2 abajo | kilómetros por hora, y no 50
  lee | dos por cuarenta por sesenta, entre cien, es cuarenta y ocho.
figura: tres-medias
calculadora: tres-medias
apuesta:
  p: "Un encuestador va a un pueblo a 40 kilómetros por hora y vuelve por el mismo camino a 60. ¿Cuál fue su velocidad promedio?"
  o: ["48", "50", "52"]
  x: "Pasó más tiempo en la ida, que fue la lenta."
confunde:
  - [centro, "Esa ficha elige entre media y mediana. Aquí se elige entre tres medias."]
  - [jensen, "Es la razón general por la que estas medias quedan ordenadas."]
---
## Notación
- $a,\,b$ | **Dos números positivos.** | $40$ y $60$
- $A$ | **Media aritmética:** se suman y se dividen entre 2. | $50$
- $G$ | **Media geométrica:** se multiplican y se saca la raíz. | $48.99$
- $H$ | **Media armónica:** 2 entre la suma de los inversos. | $48$
- $m$ | **El número que reemplaza a los dos** sin cambiar el total. |

### Símbolos de fichas anteriores
- $\sqrt{\phantom{x}}$ | **Raíz cuadrada.** Con tres números es la raíz cúbica, y así. |

## Definición y supuestos
:::anota
$$A=\frac{a+b}2\qquad G=\n{1}{\sqrt{ab}}\qquad H=\n{2}{\frac2{\frac1a+\frac1b}}$$
1 abajo | $n$ números: raíz de orden $n$
2 abajo | se promedian los inversos y se vuelve a invertir
:::
Los números son mayores que cero.

## Teorema
### a. El orden
$$H\le G\le A$$
Son iguales solo si $a=b$.
### b. Una relación
$G^2=A\cdot H$.
### c. Cuál corresponde
La media correcta es la que, puesta en lugar de cada dato, **no cambia el resultado final.**

## Demostración
**El plan.** (a) sale de que un cuadrado nunca es negativo. (b) es una cancelación. Para (c) se pide que el total quede igual y se despeja.

### 1. La geométrica no pasa a la aritmética
:::anota
$$0\le(\n{1}{\sqrt a-\sqrt b})^2=a+b-2\sqrt{ab}$$
1 abajo | es cero solo si son iguales
:::
Se pasa la raíz y se divide entre 2: $\sqrt{ab}\le\frac{a+b}2$, o sea $G\le A$.
:::usa desigualdades
Se suma y se divide entre un positivo. El signo no cambia.
:::
### 2. El producto
$H=\frac{2ab}{a+b}$. Entonces
$$A\cdot H=\frac{a+b}2\cdot\frac{2ab}{a+b}=ab=G^2$$
**Queda probado (b).** De ahí, $H=G\cdot\frac GA$. Como $G/A$ es 1 o menos, $H\le G$. **Queda probado (a).**
:::cuenta Con 40 y 60
$50\cdot48=2400=40\cdot60$, y $\sqrt{2400}=48.99$.
:::
### 3. Conservar el resultado
**Sumas.** Se busca $m$ tal que $m+m=a+b$. Sale $A$.
**Productos.** Dos años con factores $a$ y $b$. Se busca $m\cdot m=ab$. Sale $G$.
**Mismo recorrido.** Un camino de $d$ kilómetros a velocidad $a$ y otro igual a $b$ toman $\frac da+\frac db$ horas. Se busca $\frac dm+\frac dm$ igual a eso. Se cancela $d$ y sale $H$. **Queda probado (c).**
:::usa despejar
En los tres casos se deja sola a $m$.
:::
:::cuenta El viaje
120 kilómetros de ida: 3 horas. De vuelta: 2 horas. $240/5=48$.
:::

## Un ejemplo resuelto
| Situación | Datos | Media que corresponde | Resultado |
|:--|:--|:--|--:|
| Horas de dos semanas | 40 y 60 | aritmética | 50 |
| Crecimiento de dos años | +50 % y -40 % | geométrica de 1.5 y 0.6 | -5.1 % por año |
| Ida y vuelta | 40 y 60 km/h | armónica | 48 |
| Comprar 20 soles a 2 y 20 a 8 soles el kilo | 2 y 8 | armónica | 3.20 por kilo |

:::anota
$$\sqrt{\n{1}{1.5\cdot0.6}}=\sqrt{0.9}=\n{2}{0.949}$$
1 abajo | sube 50 % y baja 40 %
2 abajo | pierde 5.1 % por año
:::

**El promedio común de +50 y -40 es +5 %,** y el negocio perdió 10 % en los dos años. Ese es el error más caro de los tres.

## Problemas
### Ida lenta y vuelta rápida
Se va a 30 kilómetros por hora y se vuelve por el mismo camino a 60. ¿Cuál es la velocidad promedio?
:::respuesta 40 0 km/h
Correcto.
:::
:::si 45
Eso sería si se manejara el mismo tiempo a cada velocidad. A 30 se maneja el doble de tiempo.
:::
:::pista
Supón que el pueblo está a 60 kilómetros.
:::
:::solución
Ida en 2 horas, vuelta en 1. $120/3=40$.
:::
### Crecimiento de dos años
Las inscripciones subieron 0 % el primer año y 44 % el segundo. ¿Cuál fue el crecimiento promedio por año?
:::respuesta 20 0.1 %
Correcto.
:::
:::si 22
Subir 22 % dos veces da 48.8 %, no 44 %.
:::
:::pista
$\sqrt{1\cdot1.44}$.
:::
:::solución
$\sqrt{1.44}=1.2$: 20 % por año. Comprobación: $1.2\cdot1.2=1.44$.
:::
### Precisión y alcance de un modelo
Un clasificador acierta 90 % de los que señala y encuentra 50 % de los casos. Su medida F1 es la media armónica. ¿Cuánto vale, en porcentaje?
:::respuesta 64.3 0.1 %
Correcto.
:::
:::si 70
Esa es la aritmética. La armónica castiga más al número bajo.
:::
:::si 67.1
Esa es la geométrica.
:::
:::pista
$2\cdot0.9\cdot0.5/(0.9+0.5)$.
:::
:::solución
$0.9/1.4=0.643$. Se usa la armónica para que un modelo no esconda un alcance malo con una precisión alta.
:::
### Diferencia con dos cuadrados
Demuestra que $A^2-G^2=\left(\dfrac{a-b}2\right)^2$, y explica qué dice sobre cuándo importa elegir bien la media.
:::pista
Abre $\left(\frac{a+b}2\right)^2$ y resta $ab$.
:::
:::solución
$\frac{a^2+2ab+b^2}4-ab=\frac{a^2-2ab+b^2}4=\left(\frac{a-b}2\right)^2$. La diferencia depende de cuán separados están los datos. Si son parecidos, las tres medias casi coinciden. Si están lejos, elegir mal cambia la conclusión.
:::

## Cuándo no vale
- **Con ceros o negativos** la geométrica y la armónica no sirven. Por eso se promedian factores (0.6) y no porcentajes (-40).
- **Si los recorridos no son iguales,** la armónica lleva pesos.
- **Ninguna sustituye a la mediana** si hay valores muy alejados.

## En R
```r
x <- c(40, 60)
c(mean(x), exp(mean(log(x))), 1 / mean(1 / x))    # 50.0 48.98979 48.0
sqrt(1.5 * 0.6) - 1                               # -0.0513167
2 * 0.9 * 0.5 / 1.4                               # 0.6428571
```

## Para el informe
"Las ventas cayeron 5.1 % por año en promedio: subieron 50 % el primero y bajaron 40 % el segundo."

## Dónde leerlo
Los doctores de matemática comparan <a href="https://www.themathdoctors.org/four-kinds-of-mean/" target="_blank" rel="noreferrer">cuatro tipos de media y cuándo usar cada una</a>. En inglés.

## Explícalo sin mirar
1. Qué pregunta decide cuál media usar.
1. Por qué la velocidad promedio queda más cerca de la lenta.
1. Por qué no se promedian los porcentajes de crecimiento.
:::modelo Por qué la velocidad promedio queda más cerca de la lenta.
Los dos tramos miden lo mismo, y el lento toma más tiempo. En la mayor parte del viaje se fue despacio. La velocidad promedio es el recorrido total entre el tiempo total, así que pesa más la velocidad en que se estuvo más rato.
- El recorrido es igual en los dos tramos.
- A baja velocidad se está más tiempo.
- El promedio es recorrido total entre tiempo total.
falta | Decir que se suman las velocidades y se dividen entre dos.
:::
