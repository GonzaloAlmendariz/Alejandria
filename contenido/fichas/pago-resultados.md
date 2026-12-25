---
en: results-based payment, payment by results, impact bond
simbolos: ["θ", "m", "EE", "k"]
alias: [pago por resultados, contrato por resultados, bono de impacto social, bono de impacto, financiamiento basado en resultados, results-based financing, social impact bond, development impact bond, pay for success]
preguntas: ["Me van a pagar según el resultado, ¿qué riesgo hay?", "¿Cómo se fija la meta de un contrato por resultados?"]
respuesta: "Se paga según lo que mida una evaluación, y toda medición tiene error. Con pocos casos se paga por mejoras que no ocurrieron, o no se pagan las que sí."
formula: |
  $$P(\text{cobrar})=\Phi\!\left(\frac{\n{1}{\theta}-\n{2}{m}}{\n{3}{\text{EE}}}\right)$$
  1 arriba | la mejora que logró de verdad
  2 arriba | la mejora desde la que se paga
  3 abajo | el error estándar de la medición
  lee | el área de la campana hasta la mejora verdadera menos la meta, entre el error estándar.
figura: pago-resultados
apuesta:
  p: "Un contrato paga si la mejora medida llega a 10 puntos. El programa logra exactamente 10. ¿Qué probabilidad tiene de cobrar?"
  o: ["50 %", "95 %", "100 %"]
  x: "La medición cae por encima de 10 la mitad de las veces y por debajo la otra mitad."
confunde:
  - [trampas-meta, "Esa trata de lo que hace la gente cuando se premia un número. Esta, de lo que hace el azar con el pago, aunque nadie haga trampa."]
  - [fijar-meta, "**\"Si el programa puede lograr 10, la meta del contrato es 10.\"** Es falso. Con esa meta cobra la mitad de las veces. En la otra ficha la meta orienta un trabajo. Aquí decide un pago."]
---
## Notación
Un ministerio contrata a una organización para que más niños lean bien, y le paga según lo que se logre. Un evaluador mide la mejora:
:::anota
$$\n{1}{\hat\theta}\sim N(\n{2}{\theta},\,\n{3}{\text{EE}^2})$$
1 arriba | la mejora que sale en la medición
2 abajo | la que ocurrió de verdad
3 arriba | cuánto se mueve por la muestra
:::

- $\theta$ | **La mejora verdadera,** frente a un grupo de comparación. |
- $\hat\theta$ | **La mejora medida.** Es la que decide el pago. |
- $\text{EE}$ | **El error estándar** de la medición. |
- $m$ | **La meta:** la mejora desde la que se paga. |
- $k$ | **La tarifa** por cada punto de mejora. |
- $\Phi$ | **El área de la campana** a la izquierda de un número. |
- $\phi$ | **La altura de la campana** en un número. En cero vale 0.4. |

## Definición y supuestos
Hay dos maneras frecuentes de pagar:

- **Por meta.** Se paga un monto fijo si $\hat\theta\ge m$, y nada si no llega.
- **Por punto.** Se paga $k$ por cada punto medido. Casi siempre con piso: si la medición sale negativa, se paga cero y nadie devuelve dinero.

Se supone que:

1. La medición acierta en promedio: el diseño no está sesgado.
1. El error de la medición sigue una campana.
1. Nadie cambia los datos ni elige a quién medir.

## Teorema
### a. Pago por meta
:::anota
$$P(\text{cobrar})=\Phi\!\left(\frac{\n{1}{\theta}-\n{2}{m}}{\text{EE}}\right)$$
1 arriba | lo que logró de verdad
2 abajo | lo que pide el contrato
:::
Si no hubo mejora, es $1-\Phi(m/\text{EE})$. Si se logró justo la meta, es $1/2$.
### b. Pago por punto, sin piso
El pago promedio es $k\theta$: lo justo.
### c. Pago por punto, con piso en cero
$$E(\text{pago})=k\left[\theta\,\Phi\!\left(\tfrac{\theta}{\text{EE}}\right)+\text{EE}\,\phi\!\left(\tfrac{\theta}{\text{EE}}\right)\right]\ge k\theta$$
Si no hubo mejora, se paga en promedio $0.4\,k\,\text{EE}$.

## Demostración
**El plan.** El pago depende de la medición, que es una campana centrada en la mejora verdadera. Se calcula qué parte de esa campana cobra y cuánto.

### 1. Llegar a la meta
Se resta la mejora verdadera y se divide entre el error estándar. Cobrar es que una campana estándar quede por encima de $(m-\theta)/\text{EE}$. Por simetría, eso es lo que queda por debajo de $(\theta-m)/\text{EE}$. **Queda probado (a).**
:::cuenta Meta de 5 puntos
Con $\text{EE}=4$ y sin mejora: $1-\Phi(5/4)=1-0.894=0.106$. Uno de cada diez programas inútiles cobra.
:::
### 2. Sin piso
El pago es $k\hat\theta$. Su promedio es $k$ por el promedio de $\hat\theta$, que es $\theta$ por el supuesto 1. **Queda probado (b).**
:::cuenta Mejora de 5 puntos
Con una tarifa de 1000 soles por punto, el pago promedio es 5000.
:::
### 3. El piso no es neutral
Con piso se paga $k$ por el mayor entre $\hat\theta$ y cero. Las mediciones altas por azar se pagan completas. Las bajas por azar deberían compensarlas, y el piso las borra. El promedio de una campana cortada en cero es la expresión de (c). Nunca es menor que $k\theta$, porque el mayor entre $\hat\theta$ y cero nunca es menor que $\hat\theta$. **Queda probado (c).**
:::cuenta Un programa que no logra nada
Con $\theta=0$ queda $k\cdot\text{EE}\cdot\phi(0)=1000\cdot4\cdot0.399=1596$ soles por no lograr nada.
:::

## Un ejemplo resuelto
Una medición con error estándar de 4 puntos y tres programas. El primer contrato paga 10 000 soles si se llega a 5 puntos. El segundo paga 1000 soles por punto, sin cobrar los negativos. Cifras inventadas.

| Mejora verdadera | Probabilidad de cobrar por meta | Pago promedio por punto | Pago justo |
|--:|--:|--:|--:|
| 0 | 11 % | 1596 | 0 |
| 5 | 50 % | 5202 | 5000 |
| 10 | 89 % | 10 008 | 10 000 |

- **Quien logra justo la meta cobra la mitad de las veces.** Si la organización necesita ese pago para seguir, el contrato es una moneda al aire. Conviene una meta más baja que lo esperado, o pagar por punto.
- **El piso cuesta poco si el programa funciona** y mucho si no. Se arregla con una muestra mayor: con el cuádruple de casos, el error baja a la mitad y ese pago también.

**Cómo se hizo en India.** En un bono de impacto para que las niñas vayan a la escuela y aprendan, el 80 % del pago dependía del aprendizaje y el 20 %, de la matrícula. El aprendizaje se midió con un sorteo de aldeas, y se pagó por la suma de lo ganado por todos los alumnos. Superó la meta: 160 % en aprendizaje y 92 % de niñas matriculadas.

**Lo que cuesta.** En cuatro bonos con apoyo británico, armar y administrar el contrato agregó cerca de 10 % al presupuesto. Todavía no hay un estudio que muestre que pagar así logre más que pagar de la manera usual.

## Problemas
### Pagar por nada
Un contrato paga si la mejora medida llega a 10 puntos. El error estándar es 5. $\Phi(2)=0.977$. ¿Qué probabilidad tiene de cobrar un programa que no logra nada?
:::respuesta 0.023
Correcto: cerca de 2 de cada 100.
:::
:::si 0.977
Esa es la probabilidad de no cobrar.
:::
:::si 0.5
Eso pasa si logra exactamente la meta.
:::
:::pista
La meta está a dos errores estándar de cero.
:::
:::solución
$1-\Phi(10/5)=1-0.977=0.023$.
:::
### El costo del piso
Se paga 500 soles por punto y las mediciones negativas cuentan como cero. El error estándar es de 10 puntos. ¿Cuántos soles se pagan, en promedio, a un programa que no logra nada? Usa 0.4 para la altura de la campana.
:::respuesta 2000
Correcto.
:::
:::si 0
Sería así si las mediciones negativas se descontaran. El piso las borra.
:::
:::si 5000
Es la tarifa por el error estándar. Falta multiplicar por 0.4.
:::
:::pista
$0.4\cdot k\cdot\text{EE}$.
:::
:::solución
$0.4\cdot500\cdot10=2000$.
:::
### Lograr la meta
Un programa logra 13 puntos, la meta es 10 y el error estándar es 3. $\Phi(1)=0.84$. ¿Qué probabilidad tiene de cobrar?
:::respuesta 0.84
Correcto.
:::
:::si 1
Superó la meta de verdad, pero se paga por la medición, y puede salir baja.
:::
:::si 0.16
Es la probabilidad de no cobrar.
:::
:::pista
¿A cuántos errores estándar está de la meta?
:::
:::solución
$(13-10)/3=1$ y $\Phi(1)=0.84$.
:::
### Nivel o avance
Un contrato puede pagar por cada niño que lea por encima de un nivel, o por lo que avance cada niño. Las escuelas eligen a quién atender. ¿Cuál conviene?
:::opciones
- Por lo que avance cada niño :: Correcto. Avanzar cuenta igual desde cualquier punto. Se puede pagar más por quienes parten más atrás.
- Por superar el nivel :: Conviene atender a quienes ya están cerca del nivel y dejar a los que más lo necesitan.
- Da igual, si la meta es la misma :: Cambia a quién le conviene atender a la escuela.
:::
:::pista
¿A qué niños buscaría una escuela que quiere cobrar?
:::
:::solución
La primera.
:::
### Explicarlo a quien firma
Una organización pequeña va a firmar un contrato que paga todo o nada, con la meta igual a lo que suele lograr. Explícale el riesgo en tres frases.
:::pista
¿Cuántas veces cobraría si trabaja como siempre?
:::
:::solución
Aunque trabajes tan bien como siempre, la medición puede salir un poco por debajo de la meta. Con la meta en tu promedio, eso pasa la mitad de las veces. Pide una meta más baja, un pago por cada punto o una muestra más grande.
:::

## Cuándo no vale
- **Sin grupo de comparación** se paga por lo que habría mejorado solo, y se castiga por una sequía. Ver [[contrafactual|contrafactual]].
- **Quien cobra mide.** El evaluador tiene que ser otro, y se revisan los registros: ve [[verificar-registros|verificación de registros]].
- **Resultados que tardan.** Un contrato de tres años no puede pagar por ingresos dentro de diez.
- **Muchos indicadores.** Con uno o dos se entiende qué se compra. Con diez, se negocia cuál pesa.

## En R
```r
ee <- 4; meta <- 5; k <- 1000; real <- c(0, 5, 10)
data.frame(real, cobra = round(pnorm((real - meta) / ee), 2),
           por_punto = round(k * (real * pnorm(real / ee) + ee * dnorm(real / ee))))
set.seed(72)                    # lo mismo, midiendo un millón de veces un programa inútil
round(mean(pmax(rnorm(1e6, 0, ee), 0)) * k, -2)
```

## Para el informe
:::anota
"Con la muestra propuesta, {1:un programa que no logra nada cobraría 11 % de las veces}, y {2:uno que logra justo la meta, la mitad}. {3:Recomendamos pagar por punto y cuadruplicar la muestra}."
1 arriba | el riesgo de quien paga
2 abajo | el riesgo de quien cobra
3 abajo | una salida que ayuda a los dos
:::

## Dónde leerlo
- Banco Mundial, <a href="https://documents1.worldbank.org/curated/en/099846504132230407/pdf/IDU02b848900027dd04d480a179090d86b2071a4.pdf" target="_blank" rel="noreferrer">bonos de impacto en educación</a>, en inglés. Reúne costos, problemas y consejos de diseño.
- IDinsight, 2018, <a href="https://golab.bsg.ox.ac.uk/documents/ID_Insight_2018_Educate_Girls_Development_Impact_Bond_-_Final_Evaluation_Report.pdf" target="_blank" rel="noreferrer">evaluación final del bono de Educate Girls</a>, en inglés.

## Explícalo sin mirar
1. Por qué quien logra justo la meta cobra la mitad de las veces.
1. Por qué un piso en cero hace pagar de más.
1. Qué cambia si la muestra es cuatro veces más grande.
1. Por qué conviene pagar por avance y no por nivel.
