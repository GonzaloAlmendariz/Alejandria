---
en: logarithm
simbolos: []
alias: [qué es un logaritmo, propiedades de los logaritmos, logaritmo en base 10, cambio de base, logaritmo de un producto, logarithm rules]
preguntas: ["¿Qué es un logaritmo, en simple?", "¿Por qué el logaritmo convierte multiplicar en sumar?"]
respuesta: "Un logaritmo cuenta multiplicaciones: a cuánto hay que elevar una base para llegar a un número. Por eso convierte productos en sumas."
formula: |
  $$\log_{\n{1}{10}}\n{2}{1000}=\n{3}{3}$$
  1 abajo | el número que se multiplica
  2 arriba | a donde se quiere llegar
  3 abajo | diez por diez por diez
  lee | el logaritmo en base diez de mil es tres.
figura: logaritmos
apuesta:
  p: "Un rumor llega cada día a diez veces más personas. ¿Cuántos días más tarda en pasar de mil a un millón que de uno a mil?"
  o: ["Los mismos", "Mil veces más", "El doble"]
  x: "En los dos tramos se multiplica por mil, que son tres veces por diez."
confunde:
  - [log, "Esa ficha usa el logaritmo en una regresión y enseña a leer el coeficiente en porcentaje. Aquí se ve qué es y por qué tiene esas reglas."]
  - [escala-log, "Allí se decide cuándo dibujar un gráfico con distancias de logaritmo."]
---
## Notación
- $b$ | **La base:** el número que se multiplica por sí mismo. Es positiva y distinta de 1. | $10$, $2$ o $e$
- $\log_b x$ | **A cuánto hay que elevar $b$ para que dé $x$.** | $\log_{10}1000=3$
- $\ln x$ | **El logaritmo con base $e=2.718$.** Es el que se usa casi siempre en estadística. |
- $x,\,y$ | **Números positivos.** |
- $u,\,v$ | **Los exponentes de $x$ y de $y$.** |
- $k$ | **Un número cualquiera** al que se eleva $x$. |

### Símbolos de fichas anteriores
- $e$ | **El número 2.718.** Sale de crecer sin pausa. |

## Definición y supuestos
:::anota
$$\log_b x=u\quad\Leftrightarrow\quad\n{1}{b^{\,u}}=x$$
1 abajo | la misma frase, al revés
:::
1. $x$ es mayor que cero. Ningún exponente convierte a $b$ en cero ni en un negativo.
1. $b^{\,u}\cdot b^{\,v}=b^{\,u+v}$: tres factores y luego dos son cinco factores.

## Teorema
### a. Un producto se vuelve suma
$$\log_b(xy)=\log_bx+\log_by$$
### b. Un exponente baja a multiplicar
$$\log_b(x^k)=k\log_bx$$
### c. Cambio de base
:::anota
$$\log_bx=\frac{\ln x}{\n{1}{\ln b}}$$
1 abajo | siempre el mismo número
:::

## Demostración
**El plan.** Un logaritmo es un exponente. Se escribe cada número como la base elevada a algo y se usan las reglas de los exponentes, que se ven contando factores.

### 1. El producto
Si $u=\log_bx$ y $v=\log_by$, entonces $x=b^u$ y $y=b^v$:
$$xy=b^{\,u}\cdot b^{\,v}=b^{\,u+v}$$
El exponente que da $xy$ es $u+v$. **Queda probado (a).**
:::cuenta Con base 2
$8\cdot16=128$. Los exponentes son 3 y 4, y $2^7=128$.
:::
### 2. La potencia
$x^k=(b^{\,u})^k=b^{\,ku}$: $k$ grupos de $u$ factores. El exponente es $ku$. **Queda probado (b).**
:::cuenta Mil al cuadrado
$\log_{10}1000^2=2\cdot3=6$, y $1000^2$ es un millón.
:::
### 3. Otra base
De $b^{\,u}=x$ se toma $\ln$ a los dos lados y se usa (b): $u\ln b=\ln x$. Se divide. **Queda probado (c).**
:::usa despejar
Lo que se hace a un lado del igual se hace también al otro.
:::
:::cuenta Duplicaciones hasta mil
$\ln1000/\ln2=6.908/0.693=9.97$: casi diez duplicaciones, y $2^{10}=1024$.
:::

## Un ejemplo resuelto
Pasos iguales en la escala de logaritmo son multiplicaciones iguales:

| Ingreso | $\log_{10}$ | $\ln$ |
|--:|--:|--:|
| 500 | 2.70 | 6.21 |
| 1000 | 3.00 | 6.91 |
| 2000 | 3.30 | 7.60 |
| 4000 | 3.60 | 8.29 |

:::anota
$$\ln1000-\ln500=\n{1}{0.69}=\ln4000-\ln2000$$
1 abajo | duplicar es siempre el mismo paso
:::
500 soles más para quien gana 500 pesan lo mismo que 2000 más para quien gana 2000.

**Por qué lo usan todos los programas.** La probabilidad de las respuestas de 1100 personas es un producto de 1100 números menores que 1. Si cada uno es 0.5, da algo como $10^{-331}$, y la computadora lo confunde con cero. La suma de los logaritmos es $-762$, un número común.

## Problemas
### Logaritmo de 2000
$\log_{10}2=0.301$. ¿Cuánto es $\log_{10}2000$?
:::respuesta 3.301 0.001
Correcto.
:::
:::si 0.903
Multiplicaste los logaritmos. Multiplicar adentro es sumar afuera.
:::
:::si 301
Multiplicaste 0.301 por mil.
:::
:::pista
$2000=2\cdot1000$.
:::
:::solución
$0.301+3=3.301$.
:::
### Duplicaciones de un rumor
Un rumor empieza en una persona y duplica cada hora a quienes lo saben. ¿Cuántas horas tarda en llegar a 500 personas?
:::respuesta 8.97 0.05 horas
Correcto.
:::
:::si 250
Calculaste como si cada hora se agregaran dos personas.
:::
:::pista
$\ln500/\ln2$.
:::
:::solución
$6.215/0.693=8.97$. En nueve horas son 512.
:::
### Logaritmo de una suma
Un alumno escribe $\ln(a+b)=\ln a+\ln b$. ¿Es correcto?
:::opciones
- No: con $a=b=1$ da 0.69 a un lado y 0 al otro :: Correcto. La suma de logaritmos es el logaritmo del producto.
- Sí, es la regla del producto :: La regla es para $ab$, no para $a+b$.
- Sí, si los dos son positivos :: Los dos valen 1 en el contraejemplo y falla igual.
:::
:::pista
Prueba con 1 y 1.
:::
:::solución
$\ln2=0.69$ y $\ln1+\ln1=0$. No hay una regla simple para el logaritmo de una suma.
:::
### Regla del cociente
Demuestra que $\log_b(x/y)=\log_bx-\log_by$.
:::pista
Escribe $x=y\cdot\frac xy$ y usa (a).
:::
:::solución
Por (a), $\log_bx=\log_by+\log_b(x/y)$. Se pasa $\log_by$ restando. En particular, $\log_b(1/y)=-\log_by$, porque $\log_b1=0$.
:::

## Cuándo no vale
- **No hay logaritmo de cero ni de un negativo.** Con ingresos en cero hace falta otra solución: [[muchos-ceros]].
- **El promedio de los logaritmos no es el logaritmo del promedio.** Al volver sale la media geométrica: [[tres-medias]].
- **Hay que decir la base.** En R, `log` es el natural. En una hoja de cálculo, `LOG` suele ser el de base 10.

## En R
```r
log10(1000)                  # 3
log(1000) / log(2)           # 9.965784, igual que log2(1000)
round(log(c(500, 1000, 2000, 4000)), 2)    # 6.21 6.91 7.60 8.29
0.5^1100                     # 0, y no lo es
1100 * log(0.5)              # -762.4619
```

## Para el informe
"Los ingresos se analizaron en logaritmos, de modo que las diferencias se leen en porcentaje."

## Dónde leerlo
La Universidad Abierta cuenta <a href="https://www.open.edu/openlearn/science-maths-technology/mathematics-statistics/john-napier/altformat-printable" target="_blank" rel="noreferrer">cómo Napier inventó los logaritmos</a> para ahorrarles multiplicaciones a los astrónomos. En inglés.

## Explícalo sin mirar
1. Qué cuenta un logaritmo.
1. Por qué un producto se convierte en suma.
1. Por qué no existe el logaritmo de cero.
:::modelo Por qué un producto se convierte en suma.
Un logaritmo es un exponente: cuántas veces se multiplica la base. Si un número son tres factores de 2 y otro son cuatro, al multiplicarlos se juntan siete factores. Los exponentes se suman, y los exponentes son los logaritmos.
- El logaritmo es un exponente.
- Multiplicar dos números junta sus factores.
- Los conteos de factores se suman.
falta | Decir que el logaritmo de una suma es la suma de los logaritmos.
:::
