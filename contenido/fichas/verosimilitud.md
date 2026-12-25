---
en: likelihood
simbolos: [L, "ℓ", "L(p)"]
alias: [likelihood, función de verosimilitud, máxima verosimilitud, estimador de máxima verosimilitud, maximum likelihood, MLE, EMV, log-verosimilitud, razón de verosimilitud, likelihood ratio, captura y recaptura]
preguntas: ["¿Qué valor explica mejor mis datos?", "¿De dónde sale el estimador?", "¿Qué es la verosimilitud?"]
respuesta: "Los datos ya están fijos. La verosimilitud compara qué tan bien los explica cada valor posible de la población."
formula: |
  $$L(p)=\n{1}{p^k}{\n{2}{(1-p)^{n-k}}}$$
  1 arriba | $p$ una vez por cada sí
  2 abajo | $1-p$ una vez por cada no
  lee | multiplica $p$ una vez por cada sí y uno menos $p$ una vez por cada no.
figura: verosimilitud
apuesta:
  p: "Siete de diez hogares dicen que sí. ¿Cuánto mejor explica eso un 70 % real que un 50 %?"
  o: ["2.3 veces", "20 veces", "1.4 veces"]
  x: "Con diez hogares, el 50 % todavía es una explicación razonable. Con 70 de 100, el mismo porcentaje, la ventaja sube a unas 3700 veces."
confunde:
  - [conjugados, "**\"La verosimilitud de 70 % es la probabilidad de que el valor real sea 70 %.\"** Es falso. Es la probabilidad de estos datos si el valor real fuera 70 %. Para la otra hace falta agregar lo que creías antes. Eso es Bayes."]
  - [valor-p, "El valor p mira un solo valor y también cuenta resultados que no viste. La verosimilitud compara valores usando solo lo que viste."]
---
## Notación
En las cuatro casas pregunta si gastan más de 5 soles: A y B dicen que no; C y D, que sí. Supón que no sabes la proporción y prueba con la mitad.
:::anota
$$L(0.5)=\n{1}{0.5\cdot0.5}\cdot\n{2}{0.5\cdot0.5}=\tfrac1{16}$$
1 arriba | los dos que dicen sí
2 abajo | los dos que dicen no
:::
- $p$ | **La proporción en la población.** No la conoces. |
- $n$ | **Cuántos preguntaste.** | $4$
- $k$ | **Cuántos dijeron que sí.** Ya está fijo. | $2$
- $L(p)$ | **La verosimilitud de $p$:** la probabilidad de ver tus respuestas si la proporción fuera $p$. | $L(0.5)=\tfrac1{16}$
- $\ln$ | **El logaritmo.** Convierte productos en sumas y no cambia dónde está la cumbre. |
- $\hat p$ | **El valor que mejor explica los datos.** | $0.5$
- $m$ | **Cuántas veces más datos** tienes. | $10$
- $c$ | **Una constante** que multiplica a la verosimilitud. |

## Definición y supuestos
Es la misma cuenta de una probabilidad, leída al revés. En una probabilidad fijas $p$ y preguntas por los datos. Aquí fijas los datos y mueves $p$:
:::anota
$$L(p)=P(\n{1}{\text{lo que viste}}\mid \n{2}{p})$$
1 arriba | fijo: ya ocurrió
2 abajo | lo que mueves para comparar
:::
La **razón de verosimilitud** entre dos valores, $L(p_1)/L(p_2)$, dice cuántas veces mejor explica el primero lo que viste.

Se supone que:
1. Las respuestas son independientes.
1. El modelo es correcto: todos tienen la misma probabilidad $p$ de decir que sí.

## Teorema
### a. Máximo de la verosimilitud
Si $0<k<n$, $L(p)$ tiene un solo máximo:
:::anota
$$\hat p=\frac{{\n{1}{k}}}{\n{2}{n}}$$
1 arriba | los que dijeron que sí
2 abajo | a cuántos preguntaste
:::
### b. Factores constantes
Multiplicar $L$ por un número que no depende de $p$ no cambia la cumbre ni las razones.
### c. Verosimilitud con más datos
Con $m$ veces más datos y la misma proporción, la razón entre dos valores se eleva a la $m$.

## Demostración
**El plan.** Hay que probar que ningún valor explica los datos mejor que $k/n$, y los valores son infinitos. El logaritmo convierte los productos en sumas. Después se usa una desigualdad que vale para cualquier número positivo, y al aplicarla el lado derecho se cancela. (b) y (c) salen de las reglas de fracciones y potencias.

### 1. Probabilidad de las respuestas
Cada sí tiene probabilidad $p$ y cada no, $1-p$. Como son independientes, se multiplican: $p$ aparece $k$ veces y $1-p$, $n-k$ veces.
:::anota
$$L(p)=\n{1}{p^k}{\n{2}{(1-p)^{n-k}}}$$
1 arriba | los que dijeron que sí
2 abajo | los que dijeron que no
:::
:::usa independencia
La probabilidad de que pasen varias cosas independientes es el producto.
:::
:::cuenta En las cuatro casas
$L(0.5)=0.5^2\cdot0.5^2=0.0625$ y $L(0.25)=0.25^2\cdot0.75^2\approx0.035$.
:::
### 2. Cota del logaritmo
El logaritmo nunca pasa de la recta que lo toca en 1:
:::anota
$$\n{1}{\ln x}\le \n{2}{x-1}$$
1 arriba | la curva
2 abajo | la recta que la toca en 1
:::
Solo hay igualdad en $x=1$. Los dos valen 0 ahí, y en cualquier otro punto el logaritmo queda debajo. La prueba con derivadas está en [[reglas|Reglas de derivación]].
:::cuenta A los dos lados de 1
$\ln2=0.69$, menor que $2-1=1$. $\ln0.5=-0.69$, menor que $0.5-1=-0.5$.
:::
:::nota Uso de la desigualdad
Permite encontrar la cumbre sin derivar.
:::
### 3. Comparación con k/n
Llama $\hat p=k/n$ y compara por logaritmos. Aplica la desigualdad a cada parte:
:::anota
$$\begin{aligned}\ln\frac{L(p)}{L(\hat p)}&=\n{1}{k\ln\frac p{\hat p}}+\n{2}{(n-k)\ln\frac{1-p}{1-\hat p}}\\[6pt]&\le k\Bigl(\n{3}{\frac p{\hat p}-1}\Bigr)+(n-k)\Bigl(\frac{1-p}{1-\hat p}-1\Bigr)\end{aligned}$$
1 arriba | los que dijeron que sí
2 arriba | los que dijeron que no
3 abajo | la recta, en lugar del logaritmo
:::
Como $k/\hat p=n$ y $(n-k)/(1-\hat p)=n$, el lado derecho es
:::anota
$$\n{1}{np-k}+\n{2}{n(1-p)-(n-k)}=0$$
1 arriba | lo que dejan los que dijeron sí
2 abajo | lo mismo, con el signo cambiado
:::
El logaritmo de la razón no pasa de 0, así que $L(p)\le L(\hat p)$. Hay igualdad solo si $p=\hat p$. **Queda probado (a).**
:::cuenta En las cuatro casas
$\ln(0.035/0.0625)\approx-0.58$, menor que 0.
:::
### 4. Efecto de una constante
Si en vez de $L$ usas $c\,L$, con $c>0$, entonces $cL(p_1)/cL(p_2)=L(p_1)/L(p_2)$. Las comparaciones no cambian, y la cumbre tampoco. **Queda probado (b).**
:::cuenta En las cuatro casas
Si contaras los 6 órdenes posibles, $L$ sería 6 veces mayor. La razón entre 0.5 y 0.25 sigue en $0.0625/0.0352=1.78$.
:::
:::nota Caso del coeficiente binomial
Si solo sabes que hubo $k$ síes y no en qué orden, aparece $\binom nk$ adelante. No depende de $p$ y se puede ignorar.
:::
### 5. Más datos con la misma proporción
Con $mk$ síes de $mn$,
:::anota
$$p^{mk}(1-p)^{mn-mk}=\bigl[\n{1}{p^k(1-p)^{n-k}}\bigr]^m=\n{2}{L(p)^m}$$
1 abajo | los datos de antes
2 arriba | los mismos, contados $m$ veces
:::
La razón también queda elevada a la $m$. **Queda probado (c).** Por eso el cerro se angosta alrededor de la misma cumbre.
:::cuenta De 10 a 100 hogares
La razón entre 70 y 50 % con 7 de 10 es $2.277$. Con 70 de 100 es $2.277^{10}\approx3740$.
:::

## Un ejemplo resuelto
**Número de vendedores en un mercado.** Un día marcas a 10. Otro día cuentas a 20, y 4 estaban marcadas. Llama $N$ al total.

Si $N$ fuera 30, un tercio estaría marcado y esperarías casi 7 de 20. Si fuera 200, esperarías 1. La verosimilitud de cada $N$ es la probabilidad de ver 4 marcados:
:::anota
$$L(N)=\frac{{\n{1}{\binom{10}4}}{\n{2}{\binom{N-10}{16}}}}{\n{3}{\binom N{20}}}$$
1 arriba | maneras de ver 4 de los 10 marcados
2 arriba | y 16 de los que no
3 abajo | maneras de contar 20 personas
:::
Al calcularla para todos los $N$, la cumbre está en 49 y 50, empatados. Tiene sentido: con 50, la quinta parte está marcada, y 4 de 20 es la quinta parte.

La curva baja muy lento hacia la derecha. Con el corte usual del 95 %, son razonables todos los valores entre 31 y 127. Decir "hay 50 vendedores" sin ese intervalo es engañoso.
:::usa contar-muestras
Es un sorteo sin reemplazo: se cuentan muestras.
:::

## Problemas
### Razón entre 80 y 50 %
Preguntaste a 5 personas y 4 dijeron que sí. ¿Cuántas veces mejor explica eso un 80 % que un 50 %?
:::respuesta 2.62 0.03
Correcto.
:::
:::si 1.6
Dividiste 80 entre 50. Hay que comparar las probabilidades de ver los datos.
:::
:::si 6.55
Olvidaste el que dijo que no: falta multiplicar por 0.2 arriba y por 0.5 abajo.
:::
:::pista
$0.8^4\cdot0.2$ contra $0.5^5$.
:::
:::solución
:::anota
$$\frac{\n{1}{0.8^4\cdot0.2}}{\n{2}{0.5^5}}\approx2.62$$
1 arriba | cuatro que sí y uno que no, con 80 %
2 abajo | lo mismo, con 50 %
:::
:::
### Tres respuestas afirmativas
Preguntas a tres hogares y los tres dicen que sí. ¿Cuánto vale $L(0.5)$?
:::respuesta 0.125
Correcto. $L(1)=1$, así que la cumbre está en 100 %. Con tres hogares no lo reportarías: la curva es demasiado ancha.
:::
:::si 1.5
Sumaste. Que pasen los tres es un producto.
:::
:::pista
$p^3(1-p)^0$.
:::
:::solución
:::anota
$$\n{1}{0.5\cdot0.5\cdot0.5}=0.125$$
1 arriba | uno por cada hogar
:::
Aquí $k=n$ y la cumbre está en el borde.
:::
### Razón con 40 hogares
La razón entre 70 y 50 % con 7 de 10 es 2.277. ¿Cuánto vale con 28 de 40?
:::respuesta 26.9 0.4
Correcto: 2.277 a la cuarta.
:::
:::si 9.108
Multiplicaste por 4. La evidencia independiente se multiplica entre sí: se eleva.
:::
:::pista
Son cuatro grupos de datos iguales.
:::
:::solución
:::anota
$$\n{1}{2.277\cdot2.277}\cdot\n{2}{2.277\cdot2.277}\approx26.9$$
1 arriba | los primeros 20 hogares
2 abajo | los otros 20
:::
:::
### Interpretación de la cumbre
Con 7 de 10, la cumbre está en 70 %. ¿Qué puedes afirmar?
:::opciones
- 70 % es el valor que mejor explica lo que viste :: Correcto. Es una comparación entre explicaciones.
- 70 % es el valor más probable de la población :: Hablar de qué tan probable es el valor real pide decir qué creías antes de preguntar.
- Hay 70 % de probabilidad de que la mayoría diga que sí :: Mezcla la proporción que estimas con la probabilidad de una frase.
:::
:::pista
¿Qué está fijo y qué se mueve?
:::
:::solución
La primera. El área bajo $L$ ni siquiera es 1: no es una probabilidad de $p$.
:::
### Unión de dos encuestas
La primera encuesta tiene 7 de 10 síes y la segunda, 12 de 30, independientes y de la misma población. Demuestra que la cumbre de las dos juntas está en $19/40$.
:::pista
Multiplica las dos verosimilitudes.
:::
:::solución
$p^7(1-p)^3\cdot p^{12}(1-p)^{18}=p^{19}(1-p)^{21}$. Es la verosimilitud de 19 síes de 40, y por (a) su cumbre está en $19/40=0.475$. No es el promedio simple de 70 y 40 %, que daría 55: la encuesta más grande pesa más.
:::

## Cuándo no vale
- **En una muestra por manzanas,** las respuestas no son independientes. La curva sale más angosta de lo que debería.
- **Con pesos** se usa una pseudoverosimilitud, y su error se calcula de otra manera: [[si-no|regresión con sí o no]].
- **Para elegir entre modelos,** la verosimilitud sola prefiere siempre al más grande: [[criterios|AIC y BIC]].
- **Si el modelo está mal,** encuentra el mejor valor de un modelo equivocado, y nada en el resultado lo indica.
- **Con muy pocos datos,** la cumbre se va al borde.

## En R
```r
L <- function(p, k, n) p^k * (1 - p)^(n - k)
L(0.7, 7, 10) / L(0.5, 7, 10)                    # 2.28
optimize(L, c(0, 1), k = 7, n = 10, maximum = TRUE)$maximum   # 0.7

N <- 26:300; v <- dhyper(4, 10, N - 10, 20)      # el mercado
N[v > max(v) * (1 - 1e-9)]                       # 49 50
range(N[2 * log(max(v) / v) < qchisq(0.95, 1)])  # 31 127
```

## Para el informe
"El estimador de máxima verosimilitud es de 50 vendedores, con un intervalo del 95 % de 31 a 127."

## Dónde leerlo
- La curva en movimiento, en inglés: <a href="https://rpsychologist.com/likelihood" target="_blank" rel="noreferrer">la página de Kristoffer Magnusson</a>.
- El curso 18.05 del MIT, clase 10. De ahí vienen los números 10, 20 y 4, que allí cuentan animales.

## Explícalo sin mirar
1. Qué queda fijo y qué se mueve en la verosimilitud.
1. Por qué la cumbre está en la proporción de tu muestra.
1. Por qué no es la probabilidad de que $p$ valga 70 %.
1. Qué le pasa al cerro cuando preguntas a más gente.
