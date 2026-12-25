---
en: Lagrange multipliers, constrained optimization, optimal allocation
simbolos: [λ]
alias: [multiplicadores de lagrange, lagrange, optimización con restricciones, reparto óptimo con costos, afijación óptima, precio sombra, presupuesto, neyman con costos, shadow price]
preguntas: ["¿Qué son los multiplicadores de Lagrange?", "¿Cómo reparto la muestra si cada zona cuesta distinto?"]
respuesta: "Un reparto es óptimo cuando el último sol reduce lo mismo la varianza en todas las zonas. Si en una la redujera más, convendría moverlo ahí."
formula: |
  $$\n{1}{n_h}\;\n{2}{\propto}\;\frac{\n{3}{N_hS_h}}{\n{4}{\sqrt{c_h}}}$$
  1 arriba | cuántas entrevistas le tocan a la zona $h$
  2 abajo | se lee "en proporción a"
  3 arriba | más si es grande o si su gente es muy distinta
  4 abajo | menos si ir hasta allá es caro
  lee | las entrevistas de cada zona crecen con su tamaño y su variación, y bajan con la raíz del costo.
figura: lagrange
calculadora: lagrange
apuesta:
  p: "Periferia es el doble de importante por su dispersión, pero entrevistar ahí cuesta cuatro veces más. ¿Cuántas entrevistas le tocan frente a Centro?"
  o: ["Las mismas", "El doble", "La mitad"]
  x: "Le toca el doble por su dispersión y se divide entre la raíz de 4, que es 2. Se cancelan."
confunde:
  - [reparto, "**\"Conviene gastar lo mismo en cada zona.\"** Es falso, salvo por casualidad. Lo que se iguala es la mejora que da el último sol en cada zona. En la otra ficha todas las entrevistas cuestan lo mismo."]
---
## Notación
- $W_h=N_h/N$ | **Peso de la zona.** | $\tfrac23$ Centro, $\tfrac13$ Periferia
- $S_h$ | **Desviación** adentro. | 4 y 16
- $c_h$ | **Costo de una entrevista.** | 10 y 40 soles
- $n_h$ | **Entrevistas:** lo que se decide. | 60 y 60
- $B$ | **Presupuesto.** | 3000
- $\lambda$ | **El multiplicador:** cuánto baja la varianza con un sol más. | 0.0002
- $h$ | **La zona.** | Centro o Periferia
- $K$ | **Un nombre corto** para $\sum_hW_hS_h\sqrt{c_h}$. | 42.16
- $V$ | **La varianza del promedio,** lo que se quiere achicar. |
- $L$ | **El lagrangiano:** la varianza más el multiplicador por lo que te pasas del presupuesto. |

### Símbolos de fichas anteriores
- $N_h,\;N$ | **Cuántas personas hay** en la zona y en total. |

La letra chica de abajo dice de qué zona hablas:
:::anota
$$\n{1}{n}_{\n{2}{h}}\qquad\n{3}{W}_h$$
1 arriba | entrevistas
2 abajo | en la zona $h$: Centro o Periferia
3 arriba | qué parte de los hogares vive ahí
:::

## Definición y supuestos
Quieres la menor varianza del promedio, sin pasarte del presupuesto:
:::anota
$$V=\n{1}{\sum_h}\frac{\n{2}{W_h^2S_h^2}}{\n{3}{n_h}}\qquad\text{con}\quad\n{4}{\sum_hc_hn_h=B}$$
1 abajo | suma las zonas
2 arriba | lo que pesa la zona y lo distinta que es su gente
3 abajo | más entrevistas, menos error
4 arriba | lo que gastas en todas es lo que tienes
:::
$V$ no incluye la corrección por población finita. Esa corrección resta una constante, y el mejor reparto es el mismo.

El **lagrangiano** junta las dos cosas, y se le iguala todo el gradiente a cero:
:::anota
$$L=\n{1}{V}+\n{2}{\lambda}\Bigl(\n{3}{\sum_hc_hn_h-B}\Bigr)$$
1 arriba | lo que quieres achicar
2 abajo | el costo por cada sol de más; se lee "lambda"
3 arriba | cuánto te pasas: tiene que dar cero
:::

Supuestos: las $S_h$ se conocen por un piloto o una encuesta anterior, y los $n_h$ no pasan de $N_h$.

## Teorema
### a. Condición de óptimo
En el mejor reparto con $n_h>0$, la mejora por sol es la misma en todas las zonas:
:::anota
$$\frac{\n{1}{W_h^2S_h^2/n_h^2}}{\n{2}{c_h}}=\n{3}{\lambda}$$
1 arriba | lo que baja la varianza con una entrevista más ahí
2 abajo | lo que cuesta esa entrevista
3 abajo | el mismo número en todas las zonas
lee | el último sol baja lo mismo la varianza en Centro que en Periferia.
:::
### b. Reparto óptimo
:::anota
$$n_h=\n{1}{B}\cdot\frac{\n{2}{W_hS_h/\sqrt{c_h}}}{\n{3}{\sum_kW_kS_k\sqrt{c_k}}}$$
1 abajo | el dinero que tienes
2 arriba | lo que le toca a esta zona
3 abajo | hace que el gasto total dé justo $B$
:::
y ninguno con el mismo presupuesto da menos varianza.
### c. Significado de λ
:::anota
$$V_{\min}=\frac{K^2}{\n{1}{B}},\qquad\lambda=\frac{K^2}{\n{2}{B^2}}$$
1 abajo | doble de dinero, mitad de varianza
2 abajo | doble de dinero, cada sol baja la cuarta parte
:::
con $K=\sum_hW_hS_h\sqrt{c_h}$.

## Demostración
**El plan.** Hay infinitos repartos con el mismo presupuesto y no se pueden probar uno por uno. Se supone que uno ya es el mejor: si mover un sol de zona bajara la varianza, no lo sería. De ahí sale una condición, y de la condición, la fórmula. Una desigualdad confirma que ningún reparto la supera.

### 1. Traslado de un sol
Quita un sol de la zona 1 y ponlo en la 2. Son $1/c_1$ entrevistas menos y $1/c_2$ más. Si la derivada de $V$ por sol no es igual en las dos, uno de los dos traslados baja la varianza. En el óptimo no puede haber mejora, así que son iguales. La derivada de $W_h^2S_h^2/n_h$ respecto de $n_h$ es $-W_h^2S_h^2/n_h^2$, y por sol se divide entre $c_h$. **Queda probado (a).**
:::usa minimo a
Si hubiera pendiente en alguna dirección permitida, no sería el mínimo.
:::
:::cuenta 60 y 60 entrevistas
Centro: $\dfrac{2.667^2}{60^2\cdot10}=0.0002$. Periferia: $\dfrac{5.333^2}{60^2\cdot40}=0.0002$. Mover un sol no mejora nada.
:::
:::nota Versión con gradientes
Es lo mismo que decir que el gradiente de $V$ y el del costo están en la misma recta. En el mapa, la recta del presupuesto toca una curva de nivel sin cruzarla.
:::
### 2. Despeje de $n_h$
De (a), $n_h=\dfrac{W_hS_h}{\sqrt{\lambda c_h}}$. Reemplázalo en el presupuesto:
:::anota
$$\begin{aligned}B&=\sum_hW_hS_h\,\n{1}{\frac{c_h}{\sqrt{\lambda c_h}}}\\[16pt]&=\n{2}{\frac K{\sqrt\lambda}}\\[16pt]\sqrt\lambda&=\n{3}{\frac KB}\end{aligned}$$
1 derecha | un costo entre su raíz deja la raíz
2 derecha | la suma que quedó es $K$
3 derecha | cambias de lugar $B$ y la raíz
:::
Reemplaza $\sqrt\lambda$ y sale la fórmula de $n_h$.
:::cuenta En el ejemplo
$K=2.667\sqrt{10}+5.333\sqrt{40}=42.16$. Centro: $3000\cdot(2.667/3.162)/42.16=60$.
:::
### 3. Comprobación del mínimo
La condición encuentra un candidato. Para saber que es el mejor, toma cualquier reparto que cueste $B$. Por la desigualdad de Cauchy-Schwarz,
:::anota
$$V\cdot B=\n{1}{\sum_h\Bigl(\frac{W_hS_h}{\sqrt{n_h}}\Bigr)^2}\n{2}{\sum_h\bigl(\sqrt{c_hn_h}\bigr)^2}\ \ge\ \n{3}{\Bigl(\sum_hW_hS_h\sqrt{c_h}\Bigr)^2}$$
1 arriba | la varianza, escrita como cuadrados
2 abajo | el gasto, escrito como cuadrados
3 arriba | los $n_h$ se cancelan: es $K^2$, no depende del reparto
:::
Entonces $V\ge K^2/B$, y el reparto de (b) lo alcanza. **Queda probado (b).**
:::usa punto b
Un producto punto no pasa del producto de los largos, porque el coseno no pasa de 1.
:::
:::cuenta Otro reparto de 3000 soles
Con 100 y 50, la varianza es $0.071+0.569=0.640$. Con 60 y 60 es $0.119+0.474=0.593$, igual que $42.16^2/3000$.
:::
### 4. Derivada respecto del presupuesto
La derivada de $K^2/B$ respecto de $B$ es $-K^2/B^2=-\lambda$. Un sol más baja la varianza en $\lambda$. **Queda probado (c).**
:::cuenta Presupuesto de 3001
Con 3000 la varianza mínima es 0.59259, y con 3001, 0.59240. Baja 0.0002.
:::

## Un ejemplo resuelto
Centro tiene 600 hogares parecidos entre sí, con desviación de 4. Periferia tiene 300 muy distintos entre sí, con desviación de 16. La varianza es:
:::anota
$$V=\frac{\n{1}{7.11}}{\n{2}{n_1}}+\frac{\n{3}{28.44}}{n_2}$$
1 arriba | dos tercios por 4, al cuadrado
2 abajo | entrevistas en Centro
3 arriba | un tercio por 16, al cuadrado
:::

**Si todas cuestan lo mismo,** con 90 entrevistas:

| Centro y Periferia | Varianza | Error estándar, con corrección |
|---|---|---|
| 60 y 30, proporcional | 1.067 | 0.98 |
| 45 y 45 | 0.790 | 0.83 |
| **30 y 60, óptimo** | **0.711** | **0.78** |

**Si cuestan 10 y 40,** con 3000 soles:

| Centro y Periferia | Varianza |
|---|---|
| 100 y 50 | 0.640 |
| **60 y 60, óptimo** | **0.593** |
| 33.3 y 66.7 | 0.640 |

$\lambda=0.0001975$. Con 100 soles más predice que la varianza baja 0.0198. La baja exacta es 0.0191.

## Problemas
### Reparto entre dos zonas
Dos zonas de igual tamaño. La primera tiene desviación de 10 y costo de 25. La segunda, desviación de 30 y costo de 100. ¿Cuántas entrevistas le tocan a la segunda por cada una de la primera?
:::respuesta 1.5
Correcto.
:::
:::si 3
Falta el costo: se divide entre su raíz.
:::
:::si 0.75
Dividiste entre el costo. Es entre su raíz.
:::
:::pista
$(30/10)$ contra $(10/5)$.
:::
:::solución
:::anota
$$\frac{\n{1}{30/10}}{\n{2}{10/5}}=\frac32=1.5$$
1 arriba | la segunda: su desviación entre la raíz de 100
2 abajo | la primera: su desviación entre la raíz de 25
:::
:::
### Una entrevista más en Periferia
En el ejemplo de costos iguales, estás en 60 y 30. ¿Cuánto baja la varianza, según la derivada, con una entrevista más en Periferia?
:::respuesta 0.0316
Correcto. En Centro bajaría 0.002. Por eso conviene mover entrevistas.
:::
:::si 0.002
Esa es la de Centro.
:::
:::pista
Deriva $1/n$. Lo que se gana depende del tamaño que ya tiene esa zona.
:::
:::pista
$28.44/30^2$.
:::
:::solución
$28.44/900=0.0316$.
:::
### Doble de presupuesto
En el ejemplo de costos distintos, el presupuesto pasa de 3000 a 6000. ¿Cuántas entrevistas le tocan a Centro?
:::respuesta 120
Correcto. Las proporciones no cambian.
:::
:::si 60
Se duplica todo.
:::
:::pista
$n_h$ es proporcional a $B$.
:::
:::solución
Con 3000 soles le tocan 60 a cada zona: $60\cdot10+60\cdot40=3000$. El doble de presupuesto duplica las dos, y Centro queda con 120.
:::
### Valor de λ con más presupuesto
Con 6000 soles, ¿qué le pasa a $\lambda$?
:::opciones
- Baja a la cuarta parte :: Correcto. Va con 1/B². Cada sol adicional rinde menos.
- Se duplica :: Al revés: con más dinero, el siguiente sol ayuda menos.
- Queda igual :: Eso pasaría si la precisión subiera en línea recta.
:::
:::pista
$\lambda=K^2/B^2$.
:::
:::solución
0.0000494.
:::
### Error en las desviaciones
Creías que la desviación de Periferia era 12 y repartiste 36 y 54 con costos iguales. En realidad era 16. ¿Qué tan grave es?
:::pista
Calcula $7.11/36+28.44/54$ y compáralo con 0.711.
:::
:::solución
$0.1975+0.5267=0.724$, menos de 2 % más. Como en todo mínimo suave, un error chico casi no aumenta la varianza. En una población muy desigual, un error de 5 veces sí la aumenta mucho.
:::

## Cuándo no vale
- **La condición da candidatos.** Aquí se demostró aparte que es el mínimo. En otros problemas hay que revisarlo.
- **Si pide más hogares de los que hay,** se toman todos en esa zona y el resto se reparte de nuevo.
- **Sirve para una variable.** El reparto óptimo para ingresos puede ser malo para voto.
- **Los números se redondean,** y hay que volver a sumar el costo.
- **Todo es proporcional y hay varios límites.** Entonces no hay curva que toque el límite y se usa [[reparto-lineal]].

## En R
```r
N <- c(600, 300); S <- c(4, 16); costo <- c(10, 40); B <- 3000
r <- N * S / sqrt(costo)
n <- B * r / sum(r * costo)
n                                  # 60 60
sum((N / sum(N) * S)^2 / n)        # 0.593
```

## Para el informe
:::anota
"La muestra se repartió {1:en proporción al tamaño y a la dispersión} de cada zona, y {2:en proporción inversa a la raíz del costo}.
1 arriba | más donde hay más gente y más distinta
2 abajo | menos donde es caro llegar
:::
Con el mismo presupuesto, la varianza es 7 % menor que con el reparto de 100 y 50."

## De vuelta a Lohr
@lohr(3.4) presenta el reparto óptimo con costos. La demostración de aquí sirve de preparación.

## Explícalo sin mirar
1. Qué tiene que ser igual en todas las zonas.
1. Por qué el costo entra con su raíz.
1. Qué mide λ, y por qué baja con más presupuesto.
