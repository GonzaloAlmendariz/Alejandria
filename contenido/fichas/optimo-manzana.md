---
en: optimal cluster size, cost function
simbolos: ["b*", "g(b)"]
alias: [entrevistas por manzana con derivadas, óptimo por manzana, encuestas por manzana con derivadas, costo por encuesta efectiva, función de costo, diseño óptimo, presupuesto de campo]
preguntas: ["¿De dónde sale la fórmula de entrevistas por manzana?", "¿Cuánto cuesta equivocarse en el óptimo?"]
respuesta: "Con pocas por manzana sube el gasto en viajes, y con muchas se repiten vecinos parecidos. El óptimo iguala los dos costos marginales."
formula: |
  $$\n{1}{b^*}=\sqrt{\n{2}{\frac{c_1}{c_2}}\cdot\n{3}{\frac{1-\rho}\rho}}$$
  1 arriba | cuántas entrevistas hacer en cada manzana
  2 abajo | viaje caro: aprovecha y haz más
  3 arriba | vecinos parecidos: haz menos, repiten lo mismo
  lee | divide el costo de llegar entre el de entrevistar, multiplica por uno menos $\rho$, divide entre $\rho$ y saca la raíz.
figura: optimo-manzana
calculadora: optimo-manzana
apuesta:
  p: "Llegar a una manzana cuesta 90 soles y cada entrevista, 10. Con 9000 soles y vecinos algo parecidos, ¿qué da más precisión?"
  o: ["50 manzanas con 9 entrevistas", "31 manzanas con 20 entrevistas", "Son iguales, cuestan lo mismo"]
  x: "Las 450 entrevistas del primer plan equivalen a 250 independientes. Las 620 del segundo, a 214."
confunde:
  - [cuantos-manzana, "**\"Si dos planes cuestan lo mismo, el de más entrevistas da más precisión.\"** Es falso si las entrevistas de más son de vecinos parecidos: aquí, 450 entrevistas dan más precisión que 620. La otra ficha sirve para usarlo en campo. En esta se demuestra."]
---
## Notación
- $c_1$ | **Llegar a una manzana.** | 90 soles
- $c_2$ | **Hacer una entrevista** estando ahí. | 10 soles
- $b$ | **Entrevistas por manzana.** | 9
- $\rho$ | **Cuánto se parecen los vecinos,** la correlación intraclase. | 0.10
- $\text{deff}$ | **Efecto de diseño,** $1+(b-1)\rho$. | 1.8
- $g(b)$ | **Soles por entrevista efectiva.** | 36
- $b^*$ | **El número óptimo por manzana.** | 9
- $c$ | **Cuántas manzanas se visitan.** Se cancela en la cuenta. | 50
- $A,\;B$ | **Dos nombres cortos:** $A=c_1(1-\rho)$ y $B=c_2\rho$. | 81 y 1
- $K$ | **La parte del costo que no depende de $b$.** | 18
- $k$ | **Cuántas veces el óptimo** usas. | 1.67

:::anota
$$\text{deff}=\n{1}{1}+\n{2}{(b-1)}\,\n{3}{\rho}$$
1 arriba | una entrevista sola no repite a nadie
2 abajo | los vecinos que ya visitaste ahí
3 arriba | cuánto repite cada uno
:::

## Definición y supuestos
Una **entrevista efectiva** aporta lo mismo que una de muestra simple. Con $c$ manzanas y $b$ entrevistas en cada una hay $cb/\text{deff}$ efectivas, y se gastan $c(c_1+c_2b)$ soles. Dividiendo, la $c$ se cancela:
:::anota
$$g(b)=\frac{(\n{1}{c_1}+\n{2}{c_2b})\,\n{3}{\bigl[1+(b-1)\rho\bigr]}}{\n{4}{b}}$$
1 arriba | llegar, una vez
2 arriba | las entrevistas, una por una
3 arriba | el aumento por preguntar a vecinos parecidos
4 abajo | repartido entre las que hiciste
lee | lo que cuesta una manzana, agrandado por lo que se repite, entre las entrevistas que trajiste.
:::
Lo que se minimiza es $g$. Con un presupuesto fijo, el $b$ que la hace más chica da la mayor precisión.

Supuestos: manzanas parecidas en tamaño, el mismo $b$ en todas, $0<\rho<1$ y una población mucho más grande que la muestra.

## Teorema
### a. Número óptimo
$$b^*=\sqrt{\frac{c_1}{c_2}\cdot\frac{1-\rho}\rho}$$
### b. Mínimo único
$g$ baja antes de $b^*$ y sube después.
### c. Costo de apartarse del óptimo
Si usas $k$ veces el óptimo, la parte del costo que depende de $b$ se multiplica por
:::anota
$$\frac12\Bigl(\n{1}{k}+\n{2}{\frac1k}\Bigr)$$
1 arriba | la parte del parecido crece $k$ veces
2 abajo | la de los viajes se achica $k$ veces
:::

## Demostración
**El plan.** El costo y el parecido entre vecinos aparecen multiplicados, y así no se ve qué pasa al cambiar $b$. Al abrir el producto queda una parte fija, otra que baja con $b$ y otra que sube. El óptimo está donde las dos pendientes se compensan. (c) parte de ahí y mide cuánto cuesta alejarse.

### 1. Descomposición en sumandos
Abre el producto y divide entre $b$:
:::anota
$$g(b)=\n{1}{c_1\rho+c_2(1-\rho)}+\frac{\n{2}{c_1(1-\rho)}}b+\n{3}{c_2\rho}\,b$$
1 abajo | no tiene $b$: se paga siempre. Llámalo $K$
2 arriba | los viajes, que bajan con $b$. Llámalo $A$
3 abajo | el parecido, que sube con $b$. Llámalo $B$
:::
:::cuenta En el ejemplo
$K=9+9=18$, $A=81$ y $B=1$. Queda $g(b)=18+81/b+b$.
:::
### 2. Pendiente igual a cero
:::anota
$$g'(b)=\n{1}{-\frac A{b^2}}+\n{2}{B}=0\qquad b^*=\n{3}{\sqrt{\frac AB}}$$
1 arriba | lo que ahorras en viajes con una entrevista más
2 abajo | lo que pierdes por repetir vecinos
3 arriba | donde las dos cosas son iguales
:::
Reemplaza $A$ y $B$. **Queda probado (a).**
:::usa reglas
La derivada de $1/b$ es $-1/b^2$.
:::
:::cuenta Con $A=81$ y $B=1$
$b^*=\sqrt{81/1}=9$. En 9, la pendiente es $-\tfrac{81}{81}+1=0$.
:::
### 3. Comprobación del mínimo
$g''(b)=2A/b^3>0$. La pendiente crece siempre y cruza el cero una sola vez. **Queda probado (b).**
:::usa minimo b
Con segunda derivada positiva, basta la pendiente cero.
:::
:::cuenta A los dos lados de 9
En $b=8$ la pendiente es $-\tfrac{81}{64}+1=-0.27$. En $b=10$ es $-\tfrac{81}{100}+1=0.19$.
:::
### 4. Costo fuera del óptimo
En $b^*$ los dos sumandos son iguales: $A/b^*=Bb^*=\sqrt{AB}$. Con $k$ veces más entrevistas:
:::anota
$$\n{1}{2\sqrt{AB}}\ \to\ \n{2}{\frac{\sqrt{AB}}k}+\n{3}{k\sqrt{AB}}$$
1 arriba | en el óptimo, los dos pesan igual
2 abajo | los viajes se reparten entre más
3 arriba | el parecido pesa más
:::
La suma pasa de $2\sqrt{AB}$ a $\sqrt{AB}\,(k+1/k)$. **Queda probado (c).**
:::cuenta Con 15 en vez de 9
$k=1.67$. El factor es $(1.67+0.6)/2=1.13$. La parte que varía pasa de 18 a 20.4. Con los 18 fijos, 38.4.
:::

## Un ejemplo resuelto
| Entrevistas por manzana | 1 | 5 | **9** | 15 | 20 | 30 |
|---|---|---|---|---|---|---|
| Soles por entrevista efectiva | 100.0 | 39.2 | **36.0** | 38.4 | 42.1 | 50.7 |
| Pendiente | −80 | −2.24 | 0 | 0.64 | 0.80 | 0.91 |

La columna del 9, paso a paso:
:::anota
$$g(9)=\frac{\n{1}{(90+90)}\cdot\n{2}{1.8}}{\n{3}{9}}=36$$
1 arriba | 90 por llegar y 9 entrevistas de 10
2 arriba | lo que se repite entre 9 vecinos
3 abajo | las entrevistas que trajiste
:::

**Con 9000 soles:**
- 50 manzanas de 9: 450 entrevistas, deff de 1.8, **250 efectivas**.
- 31 manzanas de 20: 620 entrevistas, deff de 2.9, **214 efectivas**.

El primer plan tiene menos entrevistas y más precisión. Con 15 por manzana cada efectiva cuesta solo 7 % más que con 9. Cerca del fondo la curva es casi plana, y hay margen para decidir por supervisión, reemplazos o jornada.

## Problemas
### Óptimo con otros costos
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
:::anota
$$\sqrt{\n{1}{\frac{40}{10}}\cdot\n{2}{\frac{0.8}{0.2}}}=\sqrt{16}=4$$
1 arriba | llegar cuesta como 4 entrevistas
2 abajo | cuatro partes propias por una compartida
:::
:::
### Pendiente con 3 por manzana
En el ejemplo, ¿cuánto vale $g'(3)$?
:::respuesta -8
Correcto. Una más por manzana todavía baja el costo.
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
### Doble del óptimo
Por logística haces el doble de entrevistas por manzana que el óptimo. ¿En qué porcentaje sube la parte del costo que depende de $b$?
:::respuesta 25 %
Correcto. Hacer la mitad cuesta lo mismo.
:::
:::si 100
El fondo es plano. Usa $(k+1/k)/2$.
:::
:::pista
$(2+0.5)/2$.
:::
:::solución
La parte que depende de $b$ tiene dos mitades iguales en el óptimo. Al duplicar $b$, una se duplica y la otra baja a la mitad: $(2+0.5)/2=1.25$, un 25 % más.
:::
### Aumento del costo de llegada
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
### Dos preguntas con distinto óptimo
Tu encuesta mide el voto, con $\rho=0.02$, y el acceso a agua, con $\rho=0.25$. Con los costos del ejemplo, ¿qué harías?
:::pista
Calcula los dos óptimos. Después mira cuánto sube cada curva al apartarte.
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
:::anota
"El óptimo es de {1:9 entrevistas por manzana}, con un costo de llegada nueve veces mayor que el de una entrevista y una {2:correlación intraclase de 0.10}.
1 arriba | lo que da la fórmula
2 abajo | cuánto se parecen los vecinos: poco
:::
Se eligieron 10 por razones de supervisión, lo que casi no cambia el costo por entrevista efectiva."

## De vuelta a Lohr
@lohr(5.4) trata cómo diseñar una muestra por conglomerados, con sus costos.

## Explícalo sin mirar
1. Qué se está minimizando.
1. Qué sumando baja y cuál sube.
1. Por qué una diferencia chica con el óptimo casi no importa.
