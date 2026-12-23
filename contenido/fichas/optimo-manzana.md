---
en: optimal cluster size, cost function
simbolos: ["b*", "g(b)"]
alias: [óptimo por manzana, encuestas por manzana con derivadas, costo por encuesta efectiva, función de costo, diseño óptimo, presupuesto de campo]
preguntas: ["¿De dónde sale la fórmula de encuestas por manzana?", "¿Cuánto cuesta equivocarse en el óptimo?"]
respuesta: "Pocas por manzana gastan en viajes y muchas repiten vecinos parecidos. Lo mejor está donde un exceso compensa al otro."
formula: 'b^*=\sqrt{\frac{c_1}{c_2}\cdot\frac{1-\rho}\rho}'
figura: optimo-manzana
calculadora: optimo-manzana
apuesta:
  p: "Llegar a una manzana cuesta 90 soles y cada encuesta, 10. Con 9000 soles y vecinos algo parecidos, ¿qué da más precisión?"
  o: ["50 manzanas con 9 encuestas", "31 manzanas con 20 encuestas", "Son iguales, cuestan lo mismo"]
  x: "Las 450 encuestas del primer plan valen por 250 independientes. Las 620 del segundo, por 214."
confunde:
  - [cuantos-manzana, "Es la ficha para usarla en campo. Aquí se demuestra y se ve cuánto cuesta apartarse."]
---
## Notación
- $c_1$ | **Llegar a una manzana.** | 90 soles
- $c_2$ | **Hacer una encuesta** estando ahí. | 10 soles
- $b$ | **Encuestas por manzana.** | 9
- $\rho$ | **Cuánto se parecen los vecinos,** la correlación intraclase. | 0.10
- $\text{deff}$ | **Efecto de diseño,** $1+(b-1)\rho$. | 1.8
- $g(b)$ | **Soles por encuesta efectiva.** | 36

## Definición y supuestos
Una **encuesta efectiva** vale lo que una de muestra simple. Con $c$ manzanas y $b$ encuestas en cada una hay $cb/\text{deff}$ efectivas, y se gastan $c(c_1+c_2b)$ soles. Dividiendo, la $c$ se cancela:
$$g(b)=\frac{(c_1+c_2b)\,\bigl[1+(b-1)\rho\bigr]}b$$
Lo que se minimiza es $g$. Con un presupuesto fijo, el $b$ que la hace más chica da la mayor precisión.

Supuestos: manzanas parecidas en tamaño, el mismo $b$ en todas, $0<\rho<1$ y una población mucho más grande que la muestra.

## Teorema
### a. El mejor número
$$b^*=\sqrt{\frac{c_1}{c_2}\cdot\frac{1-\rho}\rho}$$
### b. Es el único
$g$ baja antes de $b^*$ y sube después.
### c. Equivocarse un poco cuesta poco
Si usas $k$ veces el óptimo, la parte del costo que depende de $b$ se multiplica por
$$\frac12\Bigl(k+\frac1k\Bigr)$$

## Demostración
### 1. Separar en sumandos
Abre el producto y divide entre $b$:
$$g(b)=\underbrace{c_1\rho+c_2(1-\rho)}_{K}+\frac{\overbrace{c_1(1-\rho)}^{A}}b+\overbrace{c_2\rho}^{B}\,b$$
$A/b$ son los viajes, que bajan. $Bb$ es el parecido, que sube.
:::cuenta En el ejemplo
$K=9+9=18$, $A=81$ y $B=1$. Queda $g(b)=18+81/b+b$.
:::
### 2. Igualar la pendiente a cero
$$g'(b)=-\frac A{b^2}+B=0\ \Rightarrow\ b^*=\sqrt{\frac AB}$$
Reemplaza $A$ y $B$. **Queda probado (a).**
:::usa reglas
La derivada de $1/b$ es $-1/b^2$.
:::
### 3. Que sea el fondo
$g''(b)=2A/b^3>0$. La pendiente crece siempre y cruza el cero una sola vez. **Queda probado (b).**
:::usa minimo
Con segunda derivada positiva, basta la pendiente cero.
:::
### 4. Apartarse del óptimo
En $b^*$ los dos sumandos son iguales: $A/b^*=Bb^*=\sqrt{AB}$. En $kb^*$ son $\sqrt{AB}/k$ y $k\sqrt{AB}$. La suma pasa de $2\sqrt{AB}$ a $\sqrt{AB}\,(k+1/k)$. **Queda probado (c).**
:::cuenta Con 15 en vez de 9
$k=1.67$. El factor es $(1.67+0.6)/2=1.13$. La parte que varía pasa de 18 a 20.4. Con los 18 fijos, 38.4.
:::

## Un ejemplo resuelto
| Encuestas por manzana | 1 | 5 | **9** | 15 | 20 | 30 |
|---|---|---|---|---|---|---|
| Soles por encuesta efectiva | 100.0 | 39.2 | **36.0** | 38.4 | 42.1 | 50.7 |
| Pendiente | −80 | −2.24 | 0 | 0.64 | 0.80 | 0.91 |

**Con 9000 soles:**
- 50 manzanas de 9: 450 encuestas, deff de 1.8, **250 efectivas**.
- 31 manzanas de 20: 620 encuestas, deff de 2.9, **214 efectivas**.

Con menos encuestas sabes más. Y con 15 por manzana cada efectiva cuesta solo 7 % más que con 9. Cerca del fondo la curva es casi plana, y hay margen para decidir por supervisión, reemplazos o jornada.

## Problemas
### Otro campo
$c_1=40$, $c_2=10$ y $\rho=0.20$. ¿Cuántas por manzana?
:::respuesta 4
Correcto.
:::
:::si 16
Falta la raíz.
:::
:::si 2
Usaste solo los costos. Falta el parecido.
:::
:::pista
$4\cdot(0.8/0.2)$.
:::
:::solución
$\sqrt{16}=4$.
:::
### Leer la pendiente
En el ejemplo, ¿cuánto vale $g'(3)$?
:::respuesta -8
Correcto. Una más por manzana todavía abarata.
:::
:::si 8
Es negativa: $-81/9+1$.
:::
:::si 48
Ese es el costo en 3, no la pendiente.
:::
:::pista
$g'(b)=-81/b^2+1$.
:::
:::solución
$-9+1=-8$.
:::
### El doble de lo óptimo
Por logística haces el doble de encuestas por manzana que el óptimo. ¿En qué porcentaje sube la parte del costo que depende de $b$?
:::respuesta 25
Correcto. Hacer la mitad cuesta lo mismo.
:::
:::si 100
El fondo es plano. Usa $(k+1/k)/2$.
:::
:::pista
$(2+0.5)/2$.
:::
:::solución
$1.25$: 25 % más.
:::
### Sube la gasolina
Llegar a una manzana pasa a costar cuatro veces más. ¿Qué le pasa al óptimo?
:::opciones
- Se duplica :: Correcto. Va con la raíz del costo.
- Se multiplica por cuatro :: La raíz lo suaviza.
- No cambia, porque depende de los vecinos :: Depende de las dos cosas.
:::
:::pista
$\sqrt4$.
:::
:::solución
Se duplica.
:::
### Dos preguntas
Tu encuesta mide el voto, con $\rho=0.02$, y el acceso a agua, con $\rho=0.25$. Con los costos del ejemplo, ¿qué harías?
:::pista
Calcula los dos óptimos. Después mira qué curva perdona más.
:::
:::solución
Salen 21 y 5. Una salida intermedia es la raíz de su producto, unas 10: es el doble de uno y la mitad del otro, y por (c) cada parte variable sube cerca de 25 %. Si una pregunta importa más, acércate a su óptimo.
:::

## Cuándo no vale
- **La $\rho$ se conoce mal.** Usa la de una encuesta anterior con preguntas parecidas.
- **Si el óptimo pasa el tamaño de la manzana,** entrevista a todos. Es un mínimo en el borde.
- **Con muy pocas manzanas** el error mismo se estima mal, aunque el costo diga otra cosa.

## En R
```r
g <- function(b, c1 = 90, c2 = 10, ro = 0.10)
  (c1 + c2 * b) * (1 + (b - 1) * ro) / b
optimize(g, c(1, 60))$minimum          # 9
sqrt(90 / 10 * (1 - 0.10) / 0.10)      # 9
g(c(5, 9, 15, 20))                     # 39.2, 36.0, 38.4, 42.1
```

## Para el informe
"Con un costo de llegada nueve veces mayor que el de una entrevista y una correlación intraclase de 0.10, el óptimo es de 9 entrevistas por manzana. Se eligieron 10 por razones de supervisión, lo que casi no cambia el costo por entrevista efectiva."

## De vuelta a Lohr
@lohr(5.4) trata cómo diseñar una muestra por conglomerados, con sus costos.

## Explícalo sin mirar
1. Qué se está minimizando.
1. Qué sumando baja y cuál sube.
1. Por qué una diferencia chica con el óptimo casi no importa.
