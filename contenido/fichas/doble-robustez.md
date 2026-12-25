---
en: doubly robust estimation, AIPW
simbolos: ["π(x)", "e(x)", "m(x)", "μ_1(x)", AIPW]
alias: [doble robustez, estimador doblemente robusto, doubly robust, AIPW, augmented inverse probability weighting, ponderación aumentada]
preguntas: ["¿Pondero por la probabilidad de participar o uso una regresión?", "¿Qué pasa si uno de mis dos modelos está mal?"]
respuesta: "Combina un modelo del resultado con otro de la participación. Acierta en promedio si al menos uno de los dos es correcto."
formula: |
  $$\text{sesgo}=\frac{\n{1}{\pi-e}}{e}\times(\n{2}{\mu_1-m})$$
  1 arriba | el error del modelo de participación
  2 abajo | el error del modelo del resultado
  lee | el error relativo de la probabilidad de participar, por el error de la predicción del resultado. Si uno es cero, el producto es cero.
figura: doble-robustez
apuesta:
  p: "Tu modelo de quién participa está mal, pero tu modelo del resultado es correcto. Usas los dos juntos. ¿El efecto sale sesgado?"
  o: [No, "Sí, la mitad", "Sí, porque un modelo está mal"]
  x: "El sesgo es el producto de los dos errores. Con uno en cero, el producto es cero."
confunde:
  - [emparejar, "**\"Doblemente robusto quiere decir que funciona aunque falte medir algo.\"** Es falso. Los dos modelos usan las mismas variables. Si falta una que importa, los dos están mal a la vez."]
  - [robusto, "El error estándar robusto corrige la medida de la incertidumbre. Este método corrige el valor estimado."]
---
## Notación
:::anota
$$\hat\mu_1=E\Bigl[\n{1}{m(X)}+\frac{\n{2}{D}}{\n{3}{e(X)}}\,\n{4}{(Y-m(X))}\Bigr]$$
1 arriba | la predicción, para todos
2 arriba | solo quienes participaron
3 abajo | pesan más los que era raro que entraran
4 arriba | lo que falló la predicción
:::

- $m(X)$ | **La predicción del resultado con programa,** según tu modelo. | $50$
- $\mu_1(X)=E[Y(1)\mid X]$ | **El promedio verdadero con programa** entre personas con ese $X$. | $60$
- $e(X)$ | **La probabilidad de participar según tu modelo.** | $0.4$
- $\pi(X)$ | **La probabilidad verdadera.** | $0.5$
- $\hat\mu_1$ | **El promedio que se estima** si todos participaran. |

### Símbolos de fichas anteriores
- $D$ | **Vale 1 si la persona participó.** |
- $X$ | **Lo que se midió antes del programa.** |
- $Y(1)$ | **El resultado con programa.** |

## Definición y supuestos
El efecto promedio necesita dos promedios: si todos participaran y si nadie participara. Aquí se desarrolla el primero. El segundo es igual, con $1-D$ en lugar de $D$ y $1-e(X)$ en lugar de $e(X)$, y se restan.

1. **Lo que importa está medido.** A igual $X$, participar no guarda relación con $Y(1)$.
1. **Traslape.** $\pi(X)>0$ y $e(X)>0$ para todos.
1. $m$ y $e$ se tratan como fijos. En la práctica se estiman, y eso cambia el error estándar.

Los dos primeros son los mismos de [[emparejar|emparejar y ponderar]]. Este método no los evita.

## Teorema
### a. El sesgo
:::anota
$$\hat\mu_1-E[Y(1)]=E\left[\n{1}{\frac{\pi(X)-e(X)}{e(X)}}\,\n{2}{\bigl(\mu_1(X)-m(X)\bigr)}\right]$$
1 arriba | error relativo de la participación
2 abajo | error de la predicción
:::
### b. Doble robustez
Si $e=\pi$, el sesgo es cero con cualquier $m$. Si $m=\mu_1$, es cero con cualquier $e$.
### c. Casos conocidos
Con $m=0$ queda la ponderación por la probabilidad inversa. Sin el segundo término queda la predicción de una regresión, y su sesgo es $E[m(X)-\mu_1(X)]$.

## Demostración
**El plan.** Se mira primero a las personas con un mismo $X$. Ahí las predicciones y los pesos son números fijos, y solo varían quién participó y qué resultado tuvo. Al restar lo verdadero, el error queda como un producto.

### 1. Promedio de quienes comparten $X$
Con $X$ fijo, el primer término es $m$. En el segundo, $DY=D\,Y(1)$, porque solo cuentan los participantes. Por el supuesto 1, $E[DY(1)\mid X]=\pi\,\mu_1$:
:::anota
$$m+\frac{\n{1}{\pi}}{\n{2}{e}}\,(\mu_1-m)$$
1 arriba | la parte que de verdad participa
2 abajo | la que creías que participa
:::
:::usa promedio-grupo b
Con $X$ fijo, $m$ y $e$ son constantes y salen del promedio.
:::
:::cuenta Un grupo de jóvenes
Participa la mitad, $\pi=0.5$, y con programa ganan 60. Tu modelo dice $e=0.4$ y $m=50$. Sale $50+\dfrac{0.5}{0.4}\cdot10=62.5$. Lo correcto es 60.
:::
### 2. Resta de lo verdadero
Quita $\mu_1$ y saca factor común $(\mu_1-m)$:
:::anota
$$m-\mu_1+\frac\pi e(\mu_1-m)=\n{1}{\Bigl(\frac\pi e-1\Bigr)}(\mu_1-m)$$
1 abajo | es lo mismo que $(\pi-e)/e$
:::
:::cuenta El mismo grupo
$(0.5-0.4)/0.4=0.25$ y $60-50=10$. El producto es 2.5, lo que sobraba.
:::
### 3. Promedio de todos los grupos
Se promedia sobre $X$. **Queda probado (a).** Si para todo $X$ el primer factor es cero, o lo es el segundo, todos los productos son cero. **Queda probado (b).**
:::usa promedio-grupo a
El promedio general es el promedio de los promedios por grupo.
:::
### 4. Los dos métodos por separado
Con $m=0$, el estimador es $E[DY/e(X)]$. Si se quita el segundo término queda $E[m(X)]$, que se aparta de $E[\mu_1(X)]$ en lo que falle $m$. **Queda probado (c).**
:::cuenta Cada uno solo
En los jóvenes, ponderar da $\dfrac{0.5}{0.4}\cdot60=75$, que son 15 de más. La predicción da 50, que son 10 de menos. Los dos juntos fallan por 2.5.
:::

## Un ejemplo resuelto
La mitad de la población es joven y la otra mitad, adulta. Datos inventados:

| Grupo | Participa de verdad | Promedio con programa |
|---|---|---|
| Jóvenes | 0.50 | 60 |
| Adultos | 0.25 | 40 |

El promedio verdadero si todos participaran es 50. Un analista usa modelos que ignoran la edad:

- **Falla solo la participación.** $e=0.4$ para todos y $m$ correcto: jóvenes 60, adultos 40. Promedio **50**.
- **Falla solo la predicción.** $e$ correcto y $m=50$ para todos: jóvenes $50+1\cdot10=60$, adultos $50+1\cdot(-10)=40$. Promedio **50**.
- **Fallan los dos.** Jóvenes 62.5 y adultos $50+\dfrac{0.25}{0.4}(-10)=43.75$. Promedio **53.1**.

:::anota
$$\frac{\n{1}{0.25\cdot10}+\n{2}{(-0.375)\cdot(-10)}}2=3.125$$
1 arriba | jóvenes: 2.5 de más
2 abajo | adultos: 3.75 de más
:::
El sesgo es ese 3.1. Un método doblemente robusto da dos oportunidades de acertar, no una garantía.

## Problemas
### Sesgo con los dos modelos mal
En un grupo, $\pi=0.3$ y tu modelo dice $e=0.25$. El promedio verdadero es 80 y tu predicción, 70. ¿Cuál es el sesgo?
:::respuesta 2
Correcto.
:::
:::si 0.5
Falta dividir entre $e$: importa el error relativo.
:::
:::si 1.67
Dividiste entre la probabilidad verdadera. El peso usa la de tu modelo, 0.25.
:::
:::pista
$(0.3-0.25)/0.25$, por $80-70$.
:::
:::solución
$0.2\cdot10=2$. La predicción sola fallaba por 10.
:::
### Una persona que pesa mucho
Tu predicción para un participante es 20 y su resultado fue 26. Su probabilidad de participar es 0.1. ¿Cuánto aporta a la suma?
:::respuesta 80
Correcto. Una sola persona aporta cuatro veces su predicción.
:::
:::si 26
Ese es su resultado. Falta que represente a las otras nueve personas parecidas que no participaron.
:::
:::si 260
Ponderaste todo el resultado. Aquí solo se pondera lo que falló la predicción.
:::
:::pista
$20+\dfrac1{0.1}(26-20)$.
:::
:::solución
$20+10\cdot6=80$. Con probabilidades muy chicas, pocas personas deciden el resultado. Por eso se informa la distribución de los pesos.
:::
### Persona que no participó
Para alguien que no participó, la predicción con programa es 35 y $e=0.6$. ¿Cuánto aporta a $\hat\mu_1$?
:::respuesta 35
Correcto. Con $D=0$, el segundo término desaparece.
:::
:::si 0
Con $D=0$ se anula la corrección, pero la predicción se suma para todos.
:::
:::pista
Reemplaza $D=0$ en la fórmula de la notación.
:::
:::solución
$35+\dfrac0{0.6}(\dots)=35$. Es una diferencia con la ponderación simple, donde los no participantes no aportan nada al promedio con programa.
:::
### Variable que nadie midió
La motivación influye en participar y en el resultado, y no está en los datos. ¿Este método corrige el sesgo?
:::opciones
- No, porque los dos modelos la omiten :: Correcto. Los dos factores del sesgo son distintos de cero.
- Sí, porque tiene dos modelos en vez de uno :: Los dos usan los mismos datos. Lo que falta en uno falta en el otro.
- Sí, si el modelo de participación predice bien :: Puede predecir bien con lo medido y seguir sin decir nada de la motivación.
:::
:::pista
¿Qué dice el primer supuesto?
:::
:::solución
La primera. Conviene calcular cuánto tendría que pesar esa variable para cambiar la conclusión: ve [[no-medido|sensibilidad a un factor no medido]].
:::
### Explicación a un cliente
Explica en dos frases, sin fórmulas, por qué usaste un método doblemente robusto y qué problema no resuelve.
:::pista
Dos modelos, un solo supuesto sobre lo medido.
:::
:::solución
Una respuesta posible: "Comparamos a participantes y no participantes parecidos de dos formas a la vez, y basta con que una esté bien planteada para que el resultado sea correcto. Si los dos grupos difieren en algo que no preguntamos, como la motivación, esa diferencia sigue en el resultado".
:::

## Cuándo no vale
- **Si falta medir algo importante,** no hay modelo que lo arregle.
- **Con los dos modelos bastante mal** puede salir peor que uno solo. En el ejemplo, los errores de los dos grupos se sumaron.
- **Con probabilidades cercanas a 0 o a 1** unos pocos casos dominan la cuenta. Se puede limitar el estudio a las personas con traslape, y decir que el resultado es solo sobre ellas.
- **El error estándar** tiene que incluir que los modelos se estimaron. Los programas especializados lo hacen.

## En R
```r
set.seed(8)
n <- 20000; joven <- rbinom(n, 1, 0.5)
d <- rbinom(n, 1, ifelse(joven == 1, 0.5, 0.25))
y <- ifelse(joven == 1, 60, 40) + rnorm(n, 0, 5)            # solo importa donde d = 1
dr <- function(m, e) mean(m + d / e * (y - m))
bien_m <- ifelse(joven == 1, 60, 40); bien_e <- ifelse(joven == 1, 0.5, 0.25)
round(c(mal_e = dr(bien_m, 0.4), mal_m = dr(50, bien_e), mal_los_dos = dr(50, 0.4)), 1)    # 50, 50 y 53
```

## Para el informe
:::anota
"El efecto se estimó {1:combinando un modelo de la participación y otro del resultado}. El método es válido si uno de los dos es correcto {2:y si no falta medir algo que influya en ambos}."
1 arriba | el nombre técnico va en el anexo
2 abajo | el supuesto que ningún modelo quita
:::

## Dónde leerlo
- Glynn y Quinn, 2010, <a href="https://www.law.berkeley.edu/files/AIPW(1).pdf" target="_blank" rel="noreferrer">An introduction to the augmented inverse propensity weighted estimator</a>, en inglés. Compara este método con otros mediante simulaciones.

## Explícalo sin mirar
1. Por qué el sesgo es un producto y qué se gana con eso.
1. Qué aporta a la cuenta una persona que no participó.
1. Por qué dos modelos no reemplazan a una variable que falta.
1. Qué revisarías en los pesos antes de informar.
